import { useReducedMotion } from "motion/react"

export default function HeroVisual() {
  const reduce = useReducedMotion()

  return (
    <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
      <svg viewBox="0 0 300 300" className="w-full h-full">
        <defs>
          <radialGradient id="badge-bg">
            <stop offset="0%" stopColor="var(--elevated)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="var(--elevated)" stopOpacity="0.95" />
          </radialGradient>
          <radialGradient id="ball-glow">
            <stop offset="0%" stopColor="var(--fire)" stopOpacity="0.08" />
            <stop offset="60%" stopColor="var(--electric)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="var(--water)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="150" cy="150" r="138" fill="url(#badge-bg)" stroke="var(--border)" strokeWidth="1" />

        {!reduce && (
          <circle
            cx="150" cy="150" r="138"
            fill="none" stroke="var(--fire)" strokeWidth="0.5" opacity="0.15"
            style={{ transformOrigin: "150px 150px", animation: "spin-slow 30s linear infinite" }}
          />
        )}

        <circle cx="150" cy="150" r="75" fill="url(#ball-glow)" stroke="var(--border)" strokeWidth="0.8" />

        <path d="M 150 75 Q 180 150 150 225" fill="none" stroke="var(--fire)" strokeWidth="1.5" strokeLinecap="round" />

        <path d="M 75 150 Q 150 180 225 150" fill="none" stroke="var(--water)" strokeWidth="1.5" strokeLinecap="round" />

        <polyline
          points="198,108 180,130 166,123 148,155 134,147 116,180 102,195"
          fill="none" stroke="var(--electric)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"
          style={reduce ? {} : { animation: "bolt-pulse 3s ease-in-out infinite" }}
        />

        <path
          d="M 35 252 Q 150 35 265 38"
          fill="none" stroke="var(--electric)" strokeWidth="1" strokeDasharray="7 6" opacity="0.35"
        />

        {!reduce && (
          <circle r="3.5" fill="var(--fire)" opacity="0.7"
            style={{ offsetPath: "path('M 35 252 Q 150 35 265 38')", offsetDistance: "0%", animation: "move-ball 4s linear infinite" }}
          />
        )}

        <path d="M 70 215 L 90 215 L 90 200" fill="none" stroke="var(--water)" strokeWidth="0.8" opacity="0.3" strokeLinejoin="round" />
        <circle cx="70" cy="215" r="2.5" fill="var(--fire)" opacity="0.5" style={reduce ? {} : { animation: "node-pulse 2.5s ease-in-out infinite 0s" }} />
        <circle cx="90" cy="200" r="2" fill="var(--water)" opacity="0.4" style={reduce ? {} : { animation: "node-pulse 2.5s ease-in-out infinite 1.2s" }} />

        <path d="M 230 85 L 210 85 L 210 100" fill="none" stroke="var(--water)" strokeWidth="0.8" opacity="0.3" strokeLinejoin="round" />
        <circle cx="230" cy="85" r="2.5" fill="var(--fire)" opacity="0.5" style={reduce ? {} : { animation: "node-pulse 2.5s ease-in-out infinite 0.6s" }} />
        <circle cx="210" cy="100" r="2" fill="var(--water)" opacity="0.4" style={reduce ? {} : { animation: "node-pulse 2.5s ease-in-out infinite 1.8s" }} />

        {!reduce && (
          <>
            <line x1="85" y1="88" x2="100" y2="98" stroke="var(--fire)" strokeWidth="0.8" opacity="0.2" strokeLinecap="round" />
            <line x1="78" y1="98" x2="93" y2="108" stroke="var(--fire)" strokeWidth="0.8" opacity="0.15" strokeLinecap="round" />
            <line x1="215" y1="212" x2="200" y2="202" stroke="var(--fire)" strokeWidth="0.8" opacity="0.2" strokeLinecap="round" />
            <line x1="222" y1="202" x2="207" y2="192" stroke="var(--fire)" strokeWidth="0.8" opacity="0.15" strokeLinecap="round" />
          </>
        )}

        <text
          x="150" y="165" textAnchor="middle"
          fontFamily="system-ui,-apple-system,sans-serif" fontWeight="800" fontSize="34"
          fill="var(--ink)" opacity="0.12"
          style={{ pointerEvents: "none", userSelect: "none" }}
        >
          R
        </text>

        <circle cx="150" cy="268" r="6" fill="none" stroke="var(--fire)" strokeWidth="1.5" opacity="0.3" />
        <path d="M 146 268 Q 150 263 154 268" fill="none" stroke="var(--electric)" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" />

        {!reduce && (
          <circle
            cx="150" cy="268" r="4" fill="var(--fire)" opacity="0.2"
            style={{ animation: "node-pulse 3s ease-in-out infinite 0.3s" }}
          />
        )}
      </svg>

      {!reduce && (
        <style>{`
          @keyframes spin-slow { to { transform: rotate(360deg); } }
          @keyframes bolt-pulse { 0%,100% { opacity: 0.6; } 50% { opacity: 1; } }
          @keyframes move-ball { 0% { offset-distance: 0%; } 100% { offset-distance: 100%; } }
          @keyframes node-pulse { 0%,100% { opacity: 0.3; r: 2; } 50% { opacity: 0.8; r: 3; } }
        `}</style>
      )}
    </div>
  )
}
