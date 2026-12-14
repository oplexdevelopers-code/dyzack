import { useEffect, useRef, useState } from 'react'

const filmUrl = (file: string) => `/films/${file}`

/**
 * DemoFilm — a portrait "see it working" showcase video.
 *
 * These are real-world demonstration films (person + product), not brand
 * animations, so the rules differ from the icon clips:
 * - Muted autoplay, playsInline, no controls, no fullscreen/PiP.
 * - Plays ONCE when a good third is on screen, then HOLDS on its bright brand
 *   card — no loop jump. Replays only if the visitor scrolls away and returns.
 * - Captions are burned into the source, so it works fully silent.
 * - Portrait (9:16), centred and height-capped so it never dominates the page.
 * - Lazy: the source attaches only as the film nears the viewport.
 * - No frame, glow or overlay — the film sits raw on black, exactly as supplied.
 */
export default function DemoFilm({
  slug,
  label,
  className = '',
}: {
  /** file stem under /films — e.g. 'hello-demo' -> hello-demo.mp4 (+ .jpg) */
  slug: string
  label: string
  className?: string
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const endedRef = useRef(false)
  const readyFiredRef = useRef(false)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  // 0 = parked on the brand card, 1 = rolling, 2 = settled back on the card
  const [phase, setPhase] = useState<0 | 1 | 2>(0)
  // muted autoplay is what browsers allow; a tap unmutes the voiceover
  const [muted, setMuted] = useState(true)

  const src = filmUrl(`${slug}.mp4`)
  const poster = filmUrl(`${slug}.jpg`)

  // Load gate: attach the source only when the film nears the viewport.
  useEffect(() => {
    if (shouldLoad) return
    const el = wrapRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [shouldLoad])

  // Play gate: run only while at least a third is on screen; once it has
  // finished we keep it parked on the brand card until fully off-screen.
  useEffect(() => {
    const el = wrapRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries.some((e) => e.intersectionRatio >= 0.35))
      },
      { threshold: [0, 0.35, 1] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Leaving the viewport entirely re-arms the film for one fresh play.
  useEffect(() => {
    const el = wrapRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.every((e) => e.intersectionRatio === 0)) {
          endedRef.current = false
          readyFiredRef.current = false
          setPhase(0)
        }
      },
      { threshold: [0] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const motionless =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const v = videoRef.current
    if (!v || !shouldLoad || motionless) return
    if (isVisible && !endedRef.current) {
      v.play().catch(() => {
        /* autoplay can be refused before first paint — the IntersectionObserver re-tries */
      })
    } else if (!isVisible) {
      v.pause()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible, shouldLoad])

  // Keep the element's real muted state in step with React state.
  useEffect(() => {
    const v = videoRef.current
    if (v) v.muted = muted
  }, [muted, shouldLoad])

  const toggleMute = () => {
    const v = videoRef.current
    const next = !muted
    setMuted(next)
    if (v) {
      v.muted = next
      if (!next) {
        v.volume = 1
        // a user gesture, so playing with sound is allowed
        if (v.paused && !endedRef.current) v.play().catch(() => {})
      }
    }
  }

  return (
    <div ref={wrapRef} className={className}>
      {/* 9:16 portrait holder keeps layout stable before the first byte (CLS-safe) */}
      <div className="relative w-full" style={{ aspectRatio: '9 / 16' }}>
        {/* brand card underneath: greets slow connections, and the video's
            fade-out at the end dissolves into this identical frame */}
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {shouldLoad && !motionless && (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              opacity: phase === 1 ? 1 : 0,
              transition: motionless
                ? 'none'
                : phase === 1
                  ? 'opacity 800ms cubic-bezier(0.4, 0, 0.2, 1)'
                  : 'opacity 900ms cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            src={src}
            poster={poster}
            muted={muted}
            playsInline
            preload="metadata"
            onPlaying={() => {
              setPhase(1)
              readyFiredRef.current = true
            }}
            onEnded={() => {
              // hold on the bright brand card — no loop jump
              endedRef.current = true
              setPhase(2)
            }}
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            aria-label={label}
          />
        )}

        {/* sound toggle — these are talking demos, so the voiceover matters.
            Silent autoplay by default (browsers require it); one tap unmutes. */}
        {shouldLoad && !motionless && (
          <button
            onClick={toggleMute}
            aria-label={muted ? `Unmute the ${label}` : `Mute the ${label}`}
            className="absolute bottom-3 right-3 z-10 w-10 h-10 rounded-full bg-black/55 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white transition-colors hover:bg-black/75"
          >
            {muted ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
