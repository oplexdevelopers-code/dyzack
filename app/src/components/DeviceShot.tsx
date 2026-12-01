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
export default function DeviceShot({ icon, colors, size = 160, delay = 0, float = false, glow = 0.5 }: DeviceShotProps) {
  return (
    <div className="relative flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={float ? { y: [0, -size * 0.015, 0] } : undefined}
          transition={float ? { duration: 7, repeat: Infinity, ease: 'easeInOut' } : undefined}
          className="relative"
        >
          {/* coloured aura — makes the icon glow and lift off the dark background */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-[26%]"
            style={{
              background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
              filter: `blur(${Math.round(size * 0.06)}px)`,
              opacity: glow * 0.09,
              transform: 'scale(0.6)',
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
