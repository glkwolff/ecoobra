interface LogoProps {
  className?: string
}

// Marca EcoObra: casa com telhado-folha integrado, em verde.
// SVG próprio em vez de sobrepor dois ícones do lucide.
export default function Logo({ className = 'w-9 h-9' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="EcoObra"
      role="img"
    >
      {/* corpo da casa */}
      <path
        d="M10 23 L24 11 L38 23 V40 a2 2 0 0 1-2 2 H12 a2 2 0 0 1-2-2 Z"
        fill="#dcfce7"
        stroke="#15803d"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* folha dentro da casa */}
      <path
        d="M24 36 C18 33 18 26 24 23 C30 26 30 33 24 36 Z"
        fill="#16a34a"
      />
      <path d="M24 23 V36" stroke="#dcfce7" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
