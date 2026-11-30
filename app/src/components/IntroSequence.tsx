import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface IntroProps {
  onDone: () => void
}

const VIDEO_LANDSCAPE = 'video/dyzack-intro.mp4'
const VIDEO_PORTRAIT = 'video/dyzack-intro-portrait.mp4'

/** Portrait phones get a dedicated vertical cut of the film; everything else gets the widescreen one. */
function useIntroVideo() {
  const pick = () =>
    typeof window !== 'undefined' && window.matchMedia('(orientation: portrait)').matches
      ? VIDEO_PORTRAIT
      : VIDEO_LANDSCAPE
  const [src, setSrc] = useState(pick)
  useEffect(() => {
    const mq = window.matchMedia('(orientation: portrait)')
    const onChange = () => setSrc(mq.matches ? VIDEO_PORTRAIT : VIDEO_LANDSCAPE)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return src
}

/**
 * The Dyzack brand film, full-screen before the site opens.
 * Browsers require a gesture before video-with-sound can autoplay, so the
 * film opens behind a single "Begin" prompt. One tap plays it with audio.
 * Skippable. Shows once per session (or always via ?film).
 */
export default function IntroSequence({ onDone }: IntroProps) {
  const [phase, setPhase] = useState<'gate' | 'playing' | 'leaving'>('gate')
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const videoSrc = useIntroVideo()

  const finish = () => {
    setPhase((p) => {
      if (p === 'leaving') return p
      // Hand off immediately: the intro lifts while the site fades in beneath,
      // so the two dissolve through black instead of blinking one after the other.
      onDone()
      return 'leaving'
    })
  }

  const begin = () => {
    setPhase('playing')
    setTimeout(() => {
      const v = videoRef.current
      if (!v) return finish()
      v.muted = false
      v.volume = 1
      v.play().catch(() => finish())
    }, 250)
  }

  return (
    <AnimatePresence>
      {phase !== 'leaving' && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.32, 0, 0.67, 0] }}
        >
          {/* ── THE GATE ── black screen, one invitation */}
          <AnimatePresence>
            {phase === 'gate' && (
              <motion.div
                className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black"
                exit={{ opacity: 0, transition: { duration: 0.8 } }}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.6, delay: 0.4 }}
                  className="flex flex-col items-center"
                >
                  <button
                    onClick={begin}
                    className="group relative w-24 h-24 rounded-full border border-white/20 hover:border-white/60 flex items-center justify-center transition-all duration-700 hover:scale-105"
                    aria-label="Begin"
                  >
                    <span className="absolute inset-0 rounded-full bg-white/[0.03] group-hover:bg-white/[0.07] transition-colors duration-700" />
                    <svg width="22" height="26" viewBox="0 0 22 26" fill="white" className="ml-1 opacity-80 group-hover:opacity-100 transition-opacity">
                      <path d="M0 0 L22 13 L0 26 Z" />
                    </svg>
                  </button>
                  <p className="text-white/40 text-xs tracking-[0.45em] uppercase mt-8 font-light">Begin</p>
                  <p className="text-white/25 text-[11px] tracking-[0.2em] uppercase mt-3 font-light">
                    Best experienced with sound
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── THE FILM ── landscape, fills the screen, sound on */}
          {phase === 'playing' && (
            <>
              <video
                key={videoSrc}
                ref={videoRef}
                className="absolute inset-0 w-full h-full object-cover"
                src={videoSrc}
                playsInline
                preload="auto"
                onEnded={finish}
                onError={finish}
              />
            </>
          )}

          {/* ── SKIP ── one persistent control, same spot from the gate
              through the whole film — it never disappears mid-playback */}
          <motion.button
            onClick={finish}
            className="absolute bottom-10 md:bottom-9 right-6 md:right-9 z-40 text-white/70 hover:text-white text-sm font-light tracking-wide border border-white/25 hover:border-white/50 rounded-full px-6 py-2.5 backdrop-blur-sm bg-black/40 transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            {phase === 'gate' ? 'Skip intro' : 'Skip'}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
