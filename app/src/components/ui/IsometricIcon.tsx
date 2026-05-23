'use client'
import { LandmarkType } from '@/types'


/** Adjusts a hex color by `delta` lightness (-100 to +100) */
function shade(hex: string, delta: number): string {
  const n = parseInt(hex.replace('#', ''), 16)
  const clamp = (v: number) => Math.max(0, Math.min(255, v))
  const r = clamp(((n >> 16) & 0xff) + delta)
  const g = clamp(((n >> 8) & 0xff) + delta)
  const b = clamp((n & 0xff) + delta)
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`
}

interface IsometricIconProps {
  type: LandmarkType
  color: string
  size?: number
  animated?: boolean
  className?: string
}

export default function IsometricIcon({
  type,
  color,
  size = 80,
  animated = false,
  className = '',
}: IsometricIconProps) {
  const L = shade(color, 60)   // top face (light)
  const M = shade(color, 20)   // right face (medium)
  const D = shade(color, -40)  // left face (dark)
  const anim = animated ? 'animate-float' : ''

  const icons: Record<LandmarkType, JSX.Element> = {
    bank: (
      <svg viewBox="0 0 100 90" width={size} height={size} className={`${anim} ${className}`}>
        {/* Base platform */}
        <polygon points="50,70 90,50 50,30 10,50" fill={D} />
        {/* Left wall */}
        <polygon points="10,50 50,30 50,10 10,30" fill={D} />
        {/* Right wall */}
        <polygon points="90,50 50,30 50,10 90,30" fill={M} />
        {/* Top roof */}
        <polygon points="50,10 70,22 50,34 30,22" fill={L} />
        {/* Columns */}
        <rect x="35" y="28" width="4" height="22" fill={M} transform="skewY(-30)" />
        <rect x="50" y="20" width="4" height="22" fill={M} transform="skewY(-30)" />
        <rect x="65" y="28" width="4" height="22" fill={M} transform="skewY(-30)" />
        {/* Steps */}
        <polygon points="20,56 80,56 85,60 15,60" fill={L} opacity="0.6" />
      </svg>
    ),
    river: (
      <svg viewBox="0 0 100 90" width={size} height={size} className={`${anim} ${className}`}>
        {/* Ground plane */}
        <polygon points="50,75 95,55 50,35 5,55" fill={shade('#1a4a1a', 20)} />
        {/* River channel */}
        <ellipse cx="50" cy="58" rx="28" ry="8" fill={color} opacity="0.9" />
        <ellipse cx="50" cy="55" rx="24" ry="6" fill={L} opacity="0.7" />
        {/* Wave lines */}
        <path d="M 30 55 Q 40 52 50 55 Q 60 58 70 55" stroke="white" strokeWidth="1.5" fill="none" opacity="0.5" />
        {/* Banks */}
        <polygon points="5,55 22,45 22,52 5,62" fill={D} />
        <polygon points="95,55 78,45 78,52 95,62" fill={D} />
        {/* Trees on banks */}
        <polygon points="18,45 22,32 26,45" fill="#2d6b2d" />
        <polygon points="74,45 78,32 82,45" fill="#2d6b2d" />
      </svg>
    ),
    farm: (
      <svg viewBox="0 0 100 90" width={size} height={size} className={`${anim} ${className}`}>
        {/* Ground */}
        <polygon points="50,75 90,55 50,35 10,55" fill={shade('#5a8a2a', 10)} />
        {/* Barn body */}
        <polygon points="25,55 50,40 75,55 50,70" fill={D} />
        <polygon points="25,55 25,42 50,27 50,40" fill={D} />
        <polygon points="75,55 75,42 50,27 50,40" fill={M} />
        {/* Barn roof */}
        <polygon points="25,42 50,27 50,22 25,37" fill={color} />
        <polygon points="75,42 50,27 50,22 75,37" fill={L} />
        {/* Barn door */}
        <rect x="44" y="56" width="12" height="14" fill={shade(color, -60)} rx="1" transform="skewX(-5)" />
        {/* Crop rows */}
        <line x1="15" y1="67" x2="38" y2="57" stroke={shade('#5a8a2a', 40)} strokeWidth="2" />
        <line x1="18" y1="70" x2="38" y2="60" stroke={shade('#5a8a2a', 40)} strokeWidth="2" />
        <line x1="62" y1="57" x2="85" y2="67" stroke={shade('#5a8a2a', 40)} strokeWidth="2" />
      </svg>
    ),
    forest: (
      <svg viewBox="0 0 100 90" width={size} height={size} className={`${anim} ${className}`}>
        {/* Ground */}
        <polygon points="50,78 92,58 50,38 8,58" fill={shade('#2d5a1a', 10)} />
        {/* Back trees */}
        <polygon points="30,58 36,35 42,58" fill={shade(color, -20)} />
        <polygon points="58,58 64,35 70,58" fill={shade(color, -20)} />
        {/* Middle tree */}
        <polygon points="42,62 50,32 58,62" fill={color} />
        <polygon points="40,55 50,38 60,55" fill={L} />
        {/* Trunks */}
        <rect x="34" y="56" width="4" height="8" fill={shade('#5a3a1a', -10)} />
        <rect x="62" y="56" width="4" height="8" fill={shade('#5a3a1a', -10)} />
        <rect x="48" y="60" width="4" height="10" fill={shade('#5a3a1a', -10)} />
        {/* Shadow */}
        <ellipse cx="50" cy="75" rx="25" ry="4" fill={D} opacity="0.3" />
      </svg>
    ),
    crane: (
      <svg viewBox="0 0 100 90" width={size} height={size} className={`${anim} ${className}`}>
        {/* Ground platform */}
        <polygon points="50,75 85,58 50,42 15,58" fill={shade('#444444', 20)} />
        {/* Building under construction */}
        <polygon points="20,58 20,40 45,25 45,42" fill={D} />
        <polygon points="45,42 45,25 55,25 55,42" fill={M} />
        <polygon points="55,42 55,25 80,40 80,58" fill={D} />
        {/* Floors */}
        <line x1="20" y1="50" x2="45" y2="37" stroke={shade('#888', 40)} strokeWidth="1" />
        <line x1="55" y1="37" x2="80" y2="50" stroke={shade('#888', 40)} strokeWidth="1" />
        {/* Crane tower */}
        <rect x="57" y="5" width="4" height="38" fill={color} />
        {/* Crane arm */}
        <line x1="59" y1="8" x2="85" y2="8" stroke={L} strokeWidth="3" />
        <line x1="59" y1="8" x2="35" y2="8" stroke={L} strokeWidth="3" />
        {/* Hook cable */}
        <line x1="75" y1="8" x2="75" y2="30" stroke={M} strokeWidth="1.5" />
        <rect x="72" y="30" width="6" height="4" fill={D} rx="1" />
      </svg>
    ),
    tree: (
      <svg viewBox="0 0 100 90" width={size} height={size} className={`${anim} ${className}`}>
        {/* Ground */}
        <ellipse cx="50" cy="75" rx="35" ry="8" fill={shade(color, -50)} opacity="0.5" />
        {/* Trunk */}
        <rect x="46" y="55" width="8" height="22" fill={shade('#5a3a1a', 10)} />
        {/* Main canopy layers */}
        <polygon points="50,15 72,50 28,50" fill={shade(color, -10)} />
        <polygon points="50,25 68,55 32,55" fill={color} />
        <polygon points="50,35 65,58 35,58" fill={L} />
        {/* Highlight */}
        <polygon points="50,20 58,38 50,34 42,38" fill={L} opacity="0.5" />
      </svg>
    ),
    cityhall: (
      <svg viewBox="0 0 100 90" width={size} height={size} className={`${anim} ${className}`}>
        {/* Ground */}
        <polygon points="50,80 92,60 50,40 8,60" fill={shade('#555', 20)} />
        {/* Main building */}
        <polygon points="15,60 50,40 85,60 50,78" fill={D} />
        <polygon points="15,60 15,45 50,25 50,40" fill={D} />
        <polygon points="85,60 85,45 50,25 50,40" fill={M} />
        {/* Dome base */}
        <ellipse cx="50" cy="25" rx="18" ry="6" fill={M} />
        {/* Dome */}
        <ellipse cx="50" cy="20" rx="14" ry="10" fill={L} />
        <ellipse cx="50" cy="16" rx="8" ry="6" fill={shade(color, 30)} />
        {/* Flag pole */}
        <line x1="50" y1="8" x2="50" y2="16" stroke={shade('#888', 20)} strokeWidth="1.5" />
        <polygon points="50,8 58,11 50,14" fill={color} />
        {/* Windows */}
        <rect x="38" y="48" width="6" height="8" fill={L} opacity="0.6" rx="1" />
        <rect x="56" y="48" width="6" height="8" fill={L} opacity="0.6" rx="1" />
        {/* Door */}
        <rect x="46" y="62" width="8" height="12" fill={shade(color, -50)} rx="2" />
      </svg>
    ),
    storm: (
      <svg viewBox="0 0 100 90" width={size} height={size} className={`${anim} ${className}`}>
        {/* Ground shadow */}
        <ellipse cx="50" cy="78" rx="35" ry="6" fill={shade(color, -60)} opacity="0.4" />
        {/* Storm cloud body */}
        <ellipse cx="50" cy="45" rx="28" ry="18" fill={shade(color, 10)} />
        <ellipse cx="35" cy="48" rx="18" ry="14" fill={color} />
        <ellipse cx="65" cy="48" rx="20" ry="14" fill={color} />
        <ellipse cx="50" cy="40" rx="22" ry="16" fill={L} />
        {/* Lightning bolt */}
        <path d="M 53 38 L 45 56 L 52 54 L 46 72" stroke="#facc15" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M 53 38 L 45 56 L 52 54 L 46 72" stroke="white" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.7" />
        {/* Rain drops */}
        <line x1="30" y1="68" x2="27" y2="78" stroke={M} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="40" y1="72" x2="37" y2="82" stroke={M} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="65" y1="68" x2="62" y2="78" stroke={M} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="75" y1="64" x2="72" y2="74" stroke={M} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    herd: (
      <svg viewBox="0 0 100 90" width={size} height={size} className={`${anim} ${className}`}>
        {/* Ground */}
        <polygon points="50,78 92,60 50,42 8,60" fill={shade('#5a8a2a', -10)} />
        {/* Back animal */}
        <ellipse cx="35" cy="58" rx="12" ry="7" fill={shade(color, -20)} />
        <circle cx="27" cy="54" r="6" fill={shade(color, -20)} />
        <line x1="30" y1="62" x2="28" y2="72" stroke={D} strokeWidth="2" />
        <line x1="40" y1="64" x2="38" y2="74" stroke={D} strokeWidth="2" />
        {/* Front animal (larger) */}
        <ellipse cx="62" cy="56" rx="14" ry="9" fill={color} />
        <circle cx="52" cy="50" r="8" fill={color} />
        <ellipse cx="50" cy="48" rx="4" ry="3" fill={L} />
        <line x1="56" y1="64" x2="53" y2="75" stroke={D} strokeWidth="2" />
        <line x1="68" y1="64" x2="65" y2="75" stroke={D} strokeWidth="2" />
        {/* Horns */}
        <line x1="49" y1="43" x2="45" y2="37" stroke={L} strokeWidth="2" />
        <line x1="53" y1="43" x2="57" y2="37" stroke={L} strokeWidth="2" />
        {/* Third animal (background right) */}
        <ellipse cx="80" cy="60" rx="10" ry="6" fill={shade(color, -30)} />
        <circle cx="73" cy="56" r="5" fill={shade(color, -30)} />
        <line x1="76" y1="66" x2="74" y2="74" stroke={D} strokeWidth="2" />
        <line x1="85" y1="66" x2="83" y2="74" stroke={D} strokeWidth="2" />
      </svg>
    ),
  }

  return icons[type] ?? null
}
