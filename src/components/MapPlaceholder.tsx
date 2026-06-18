import type { ReactNode } from 'react'

interface MapPlaceholderProps {
  className?: string
  children?: ReactNode
}

// "Mapa" esquemático e neutro, desenhado em SVG — sem foto aleatória.
// Aceita children para sobrepor bolhas/pin.
export default function MapPlaceholder({ className = '', children }: MapPlaceholderProps) {
  return (
    <div className={`relative overflow-hidden bg-[#eef4ee] ${className}`}>
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* quarteirões */}
        <g fill="#e1ebe1">
          <rect x="20" y="20" width="90" height="70" rx="4" />
          <rect x="130" y="30" width="120" height="55" rx="4" />
          <rect x="270" y="20" width="110" height="80" rx="4" />
          <rect x="30" y="120" width="70" height="90" rx="4" />
          <rect x="120" y="110" width="100" height="100" rx="4" />
          <rect x="240" y="120" width="140" height="70" rx="4" />
          <rect x="40" y="230" width="130" height="55" rx="4" />
          <rect x="190" y="225" width="180" height="60" rx="4" />
        </g>
        {/* ruas principais */}
        <g stroke="#d2decf" strokeWidth="6" strokeLinecap="round">
          <line x1="0" y1="105" x2="400" y2="105" />
          <line x1="0" y1="218" x2="400" y2="218" />
          <line x1="115" y1="0" x2="115" y2="300" />
          <line x1="232" y1="0" x2="232" y2="300" />
        </g>
        {/* um "rio" sutil */}
        <path
          d="M0 270 C 80 250, 120 200, 200 210 S 340 180, 400 150"
          fill="none"
          stroke="#cfe3df"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>
      {children}
    </div>
  )
}
