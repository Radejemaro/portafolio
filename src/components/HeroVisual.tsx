import { useReducedMotion } from "motion/react"

export default function HeroVisual() {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <div className="w-72 h-72 rounded-full bg-gradient-to-br from-pkmn-fire/20 via-pkmn-electric/20 to-pkmn-water/20 flex items-center justify-center">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="50" fill="currentColor" className="text-pkmn-fire/20" />
        </svg>
      </div>
    )
  }

  return (
    <div className="relative w-72 h-72 md:w-80 md:h-80">
      <div className="absolute inset-0 rounded-full border border-pkmn-fire/15 animate-[spin_25s_linear_infinite]" />
      <div className="absolute inset-3 rounded-full border border-pkmn-electric/10 animate-[spin_20s_linear_infinite_reverse]" />
      <div className="absolute inset-6 rounded-full border border-pkmn-water/10 animate-[spin_30s_linear_infinite]" />

      <div className="absolute inset-9 rounded-full bg-gradient-to-br from-pkmn-fire/5 via-pkmn-electric/5 to-pkmn-water/5 backdrop-blur-sm flex items-center justify-center">
        <svg
          width="140"
          height="140"
          viewBox="0 0 140 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_12px_rgba(238,68,68,0.3)]"
        >
          {/* ponytail: pokeball silhouette with volleyball seams */}
          <clipPath id="clipCircle">
            <circle cx="70" cy="70" r="60" />
          </clipPath>

          <g clipPath="url(#clipCircle)">
            {/* Top half - pokeball red */}
            <path d="M10 70 Q10 10 70 10 Q130 10 130 70 Z" fill="#ee4444" opacity="0.85" />
            {/* Bottom half - white/light */}
            <path d="M10 70 Q10 130 70 130 Q130 130 130 70 Z" fill="#f4f4f6" opacity="0.9" />

            {/* Volleyball seam curves across the whole ball */}
            <path
              d="M70 10 C45 40 45 100 70 130"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M70 10 C95 40 95 100 70 130"
              stroke="rgba(0,0,0,0.1)"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M10 70 C40 50 100 50 130 70"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M10 70 C40 90 100 90 130 70"
              stroke="rgba(0,0,0,0.08)"
              strokeWidth="2"
              fill="none"
            />

            {/* Horizontal seam area */}
            <rect x="10" y="67" width="120" height="6" fill="rgba(0,0,0,0.06)" rx="1" />

            {/* Center button - pokeball */}

            <circle cx="70" cy="70" r="14" fill="#f4f4f6" stroke="#ee4444" strokeWidth="2.5" />
            <circle cx="70" cy="70" r="7" fill="#ee4444" />
            <circle cx="70" cy="70" r="3" fill="#f4f4f6" />

            {/* Hexagon pattern overlay on bottom half */}
            <g opacity="0.06">
              {[0, 1, 2].map((row) =>
                [0, 1, 2, 3].map((col) => (
                  <polygon
                    key={`${row}-${col}`}
                    points={`${50 + col * 20 + (row % 2) * 10},${85 + row * 14} ${60 + col * 20 + (row % 2) * 10},${85 + row * 14} ${65 + col * 20 + (row % 2) * 10},${92 + row * 14} ${60 + col * 20 + (row % 2) * 10},${99 + row * 14} ${50 + col * 20 + (row % 2) * 10},${99 + row * 14} ${45 + col * 20 + (row % 2) * 10},${92 + row * 14}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                )),
              )}
            </g>
          </g>

          {/* Outer ring glow */}
          <circle cx="70" cy="70" r="60" stroke="url(#ringGrad)" strokeWidth="2" fill="none" opacity="0.6" />

          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ee4444" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#ffde34" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#6390f0" stopOpacity="0.6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  )
}
