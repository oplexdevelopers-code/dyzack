import { useEffect, useRef, useState } from 'react'

const filmUrl = (file: string) => `/films/${file}`

export type Voice = {
  /** file stem under /films — e.g. 'hello-voice' */
  slug: string
  quote: string
  name: string
  role: string
}

/**
 * Testimonial — a quiet, tap-to-play customer voice.
 *
 * Deliberately NOT autoplay: the demo films sell the product, these sell the
 * people. The card sits still — face, one-line quote, play affordance — and
 * only loads or plays when the visitor taps. Honest "illustrative" caption,
 * matching the framing used across the rest of the site.
 */
export default function Testimonial({
  voices,
  colors,
}: {
  voices: Voice[]
  colors: [string, string]
}) {
  return (
    <div className="max-w-3xl mx-auto grid gap-6 sm:grid-cols-2">
      {voices.map((v) => (
        <VoiceCard key={v.slug} voice={v} colors={colors} />
      ))}
    </div>
  )
}

function VoiceCard({ voice, colors }: { voice: Voice; colors: [string, string] }) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const src = filmUrl(`${voice.slug}.mp4`)
  const poster = filmUrl(`${voice.slug}.jpg`)

  const toggle = () => {
    if (!loaded) {
      // first tap: attach the source and mark intent to play
      setLoaded(true)
      setPlaying(true)
      return
    }
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().catch(() => {})
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  // once the source attaches after the first tap, play muted (gesture-safe),
  // then unmute via onPlaying
  useEffect(() => {
    const v = videoRef.current
    if (!v || !loaded || !playing) return
    const t = setTimeout(() => {
      v.play().catch(() => {})
    }, 60)
    return () => clearTimeout(t)
  }, [loaded, playing])

  // attach source only once the visitor has chosen to play
  useEffect(() => {
    const v = videoRef.current
    if (v && loaded && !v.currentSrc) v.load()
  }, [loaded])

  return (
    <figure className="rounded-[24px] bg-white overflow-hidden" style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause ${voice.name}'s story` : `Play ${voice.name}'s story`}
        className="relative block w-full text-left cursor-pointer group"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-black">
          <video
            ref={videoRef}
            src={loaded ? src : undefined}
            poster={poster}
            preload="none"
            playsInline
            disablePictureInPicture
            controlsList="nodownload noplaybackrate nofullscreen"
            className="absolute inset-0 w-full h-full object-cover"
            onEnded={() => setPlaying(false)}
            onPlaying={() => {
              const v = videoRef.current
              if (v && v.muted) {
                v.muted = false
                v.volume = 1
              }
            }}
          />
          {!playing && (
            <>
              <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <span
                className="absolute left-4 bottom-4 w-11 h-11 rounded-full grid place-items-center backdrop-blur-md transition-transform duration-300 group-hover:scale-110"
                style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`, boxShadow: `0 8px 24px ${colors[0]}55` }}
              >
                <svg width="15" height="17" viewBox="0 0 15 17" fill="none" aria-hidden="true">
                  <path d="M1 2.2c0-1 1.1-1.7 2-1.1l11 6.3c.9.5.9 1.8 0 2.3l-11 6.3c-.9.6-2-.1-2-1.1V2.2z" fill="white" />
                </svg>
              </span>
            </>
          )}
        </div>
      </button>
      <figcaption className="p-5">
        <p className="text-[#1d1d1f] text-[15px] font-medium leading-snug">“{voice.quote}”</p>
        <p className="mt-3 text-sm">
          <span className="font-semibold text-[#1d1d1f]">{voice.name}</span>
          <span className="text-[#6e6e73]"> · {voice.role}</span>
        </p>
        <p className="text-[#86868b] text-xs mt-1.5">Customer story — illustrative</p>
      </figcaption>
    </figure>
  )
}
