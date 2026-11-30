import { motion } from 'framer-motion'
import type { IconName } from '@/data/apps'
import AppIcon from '@/components/AppIcon'

interface DeviceShotProps {
  icon: IconName
  colors: [string, string]
  size?: number
  delay?: number
  float?: boolean
  glow?: number
}

/** Stages an app icon like an Apple device product shot: 3D tilt, floor shadow, mirror reflection, gentle levitation. */
export default function DeviceShot({ icon, colors, size = 160, delay = 0, float = true, glow = 0.5 }: DeviceShotProps) {
  return (
    <div className="relative flex flex-col items-center" style={{ perspective: 900 }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={float ? { y: [0, -size * 0.05, 0] } : undefined}
          transition={float ? { duration: 4.5 + delay, repeat: Infinity, ease: 'easeInOut' } : undefined}
          className="relative"
        >
          {/* coloured aura — makes the icon glow and lift off the dark background */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-[26%]"
            style={{
              background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
              filter: `blur(${Math.round(size * 0.22)}px)`,
              opacity: glow,
              transform: 'scale(1.0)',
            }}
          />
          <div className="relative">
            <AppIcon icon={icon} colors={colors} size={size} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
