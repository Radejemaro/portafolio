import { useReducedMotion } from "motion/react"

export default function HeroVisual() {
  const reduce = useReducedMotion()

  return (
    <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
      <svg viewBox="0 0 300 300" className="w-full h-full">
        <defs>
          <radialGradient id="coffee-bg">
            <stop offset="0%" stopColor="var(--fire)" stopOpacity="0.15" />
            <stop offset="50%" stopColor="var(--electric)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--water)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="steam-grad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="var(--fire)" stopOpacity="0" />
            <stop offset="40%" stopColor="var(--electric)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--water)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <circle cx="150" cy="150" r="140" fill="url(#coffee-bg)" />

        <circle cx="150" cy="200" r="42" fill="none" stroke="var(--fire)" strokeWidth="1" opacity="0.2" />

        <path
          d="M 130 195 L 150 75 L 170 195 Z"
          fill="none"
          stroke="var(--fire)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          opacity="0.5"
        />

        <path
          d="M 145 195 Q 150 210 155 195"
          fill="none"
          stroke="var(--fire)"
          strokeWidth="1"
          opacity="0.3"
        />
        <path
          d="M 140 197 Q 150 215 160 197"
          fill="none"
          stroke="var(--fire)"
          strokeWidth="1"
          opacity="0.2"
        />

        <g opacity="0.5">
          {[0, 1, 2].map((i) => {
            const x = 134 + i * 32
            const delay = reduce ? 0 : i * 0.4
            return (
              <path
                key={i}
                d={`M ${x} 160 Q ${x - 8} 140 ${x} 120 Q ${x + 8} 100 ${x} 80`}
                fill="none"
                stroke="var(--electric)"
                strokeWidth="1"
                strokeLinecap="round"
                opacity={reduce ? 0.25 : undefined}
                style={{
                  strokeDasharray: reduce ? "none" : "60 60",
                  strokeDashoffset: reduce ? 0 : undefined,
                  animation: reduce
                    ? "none"
                    : `steam-rise 3s ease-in-out infinite ${delay}s`,
                }}
              />
            )
          })}
        </g>

        {!reduce && (
          <g opacity="0.3">
            <text x="122" y="90" fontSize="7" fontFamily="monospace" fill="var(--water)" opacity="0.5">
              {`{ }`}
            </text>
            <text x="159" y="120" fontSize="6" fontFamily="monospace" fill="var(--water)" opacity="0.3">
              {`/>`}
            </text>
          </g>
        )}

        <circle cx="130" cy="200" r="2" fill="var(--fire)" opacity="0.4" />
        <circle cx="170" cy="200" r="2" fill="var(--electric)" opacity="0.4" />
        <circle cx="150" cy="205" r="1.5" fill="var(--water)" opacity="0.3" />

        {!reduce && (
          <g style={{ transformOrigin: "150px 150px", animation: "pulse-glow 4s ease-in-out infinite" }}>
            <circle cx="150" cy="150" r="50" fill="none" stroke="var(--fire)" strokeWidth="0.5" opacity="0.15" />
          </g>
        )}
      </svg>

      {!reduce && (
        <style>{`
          @keyframes steam-rise {
            0% { stroke-dashoffset: 60; opacity: 0; }
            20% { opacity: 0.6; }
            80% { opacity: 0.2; }
            100% { stroke-dashoffset: 0; opacity: 0; }
          }
          @keyframes pulse-glow {
            0%, 100% { transform: scale(1); opacity: 0.15; }
            50% { transform: scale(1.1); opacity: 0.3; }
          }
        `}</style>
      )}
    </div>
  )
}
