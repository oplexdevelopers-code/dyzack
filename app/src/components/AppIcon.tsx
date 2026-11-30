import type { IconName } from '@/data/apps'
import flow from '@/assets/icons/flow.webp'
import people from '@/assets/icons/people.webp'
import pulse from '@/assets/icons/pulse.webp'
import trust from '@/assets/icons/trust.webp'
import hello from '@/assets/icons/hello.webp'
import space from '@/assets/icons/space.webp'
import clarity from '@/assets/icons/clarity.webp'
import safe from '@/assets/icons/safe.webp'

// Icons bundled via Vite imports — resolved relative to the JS bundle, so they
// load correctly regardless of base path or hosting subfolder.
export const iconSrc: Record<IconName, string> = {
  flow, people, pulse, trust, hello, space, clarity, safe,
}

interface AppIconProps {
  icon: IconName
  colors?: [string, string]
  size?: number
  className?: string
}

/** A Dyzack app icon — glass artwork with a layered lift shadow tuned to its rounded tile. */
export default function AppIcon({ icon, size = 96, className = '' }: AppIconProps) {
  return (
    <div className={`relative select-none ${className}`} style={{ width: size, height: size }}>
      <img
        src={iconSrc[icon]}
        alt=""
        draggable={false}
        width={size}
        height={size}
        style={{
          width: size,
          height: size,
          display: 'block',
          // 3D-rendered artwork carries its own depth & floor — no added rounding or shadow
        }}
      />
    </div>
  )
}
