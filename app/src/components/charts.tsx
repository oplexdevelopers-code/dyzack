interface LineChartProps {
  points: number[]
  stroke: string
  height?: number
}

export function LineChart({ points, stroke, height = 90 }: LineChartProps) {
  const w = 300
  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = max - min || 1
  const step = w / (points.length - 1)
  const coords = points.map((p, i) => [i * step, height - 8 - ((p - min) / range) * (height - 16)])
  const d = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ')
  const area = `${d} L${w},${height} L0,${height} Z`
  const gid = `lg-${stroke.replace('#', '')}`

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.35" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`} />
      <path d={d} fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={coords[coords.length - 1][0]} cy={coords[coords.length - 1][1]} r="4" fill={stroke} />
      <circle cx={coords[coords.length - 1][0]} cy={coords[coords.length - 1][1]} r="7" fill={stroke} opacity="0.25" />
    </svg>
  )
}

interface BarChartProps {
  bars: number[]
  color: string
  height?: number
}

export function BarChart({ bars, color, height = 90 }: BarChartProps) {
  const max = Math.max(...bars)
  return (
    <div className="flex items-end gap-2" style={{ height }}>
      {bars.map((b, i) => (
        <div key={i} className="flex-1 rounded-t-md transition-all duration-500"
          style={{
            height: `${(b / max) * 100}%`,
            background: i === bars.length - 1 ? color : `${color}55`,
          }}
        />
      ))}
    </div>
  )
}

interface RingProps {
  progress: number
  color: string
  size?: number
  label?: string
}

export function Ring({ progress, color, size = 110, label }: RingProps) {
  const strokeW = 9
  const r = (size - strokeW) / 2
  const c = 2 * Math.PI * r
  const offset = c - (progress / 100) * c
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={strokeW} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={color} strokeWidth={strokeW} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={offset}
          style={{ filter: `drop-shadow(0 0 6px ${color}66)` }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-semibold text-white">{label ?? `${progress}%`}</span>
      </div>
    </div>
  )
}
