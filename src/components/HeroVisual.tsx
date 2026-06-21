import { useReducedMotion } from "motion/react"

export default function HeroVisual() {
  const reduce = useReducedMotion()

  return (
    <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
      <svg viewBox="0 0 300 300" className="w-full h-full">
        <defs>
          <radialGradient id="vcourt-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--fire)" stopOpacity="0.08" />
            <stop offset="50%" stopColor="var(--electric)" stopOpacity="0.03" />
            <stop offset="100%" stopColor="var(--bg)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="vball-fill" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#f8f4ee" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#e8e0d8" stopOpacity="0.95" />
          </radialGradient>
          <radialGradient id="vball-shade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0,0,0,0)" stopOpacity="0" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.4)" stopOpacity="0.4" />
          </radialGradient>
          <filter id="vsoft-glow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="vball-shadow">
            <feGaussianBlur stdDeviation="1.5" />
            <feComponentTransfer><feFuncA type="linear" slope="0.25"/></feComponentTransfer>
          </filter>
        </defs>

        <rect x="75" y="15" width="150" height="270" rx="6" fill="url(#vcourt-glow)" />
        <rect
          x="75" y="15" width="150" height="270" rx="2"
          fill="var(--court-surface)"
          opacity="0.5"
        />
        <rect
          x="75" y="15" width="150" height="270" rx="2"
          fill="none" stroke="var(--fire)" strokeWidth="2" opacity="0.75"
          filter={reduce ? undefined : "url(#vsoft-glow)"}
          style={reduce ? {} : { animation: "court-pulse 4s ease-in-out infinite" }}
        />
        <line x1="75" y1="150" x2="225" y2="150" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="6 6" opacity="0.5" />
        <polyline
          points="73,145 84,151 95,139 106,151 117,139 128,151 139,139 150,151 161,139 172,151 183,139 194,151 205,139 216,151 227,145"
          fill="none"
          stroke="var(--electric)"
          strokeWidth="2"
          opacity="0.85"
          strokeLinecap="round" strokeLinejoin="round"
          filter={reduce ? undefined : "url(#vsoft-glow)"}
          style={reduce ? {} : { animation: "net-pulse 3.5s ease-in-out infinite" }}
        />
        <line x1="75" y1="120" x2="75" y2="180" stroke="var(--muted)" strokeWidth="2.5" opacity="0.4" strokeLinecap="round" />
        <line x1="225" y1="120" x2="225" y2="180" stroke="var(--muted)" strokeWidth="2.5" opacity="0.4" strokeLinecap="round" />
        <line x1="75" y1="107" x2="225" y2="107" stroke="var(--water)" strokeWidth="1.2" strokeDasharray="10 6" opacity="0.55" />
        <line x1="75" y1="193" x2="225" y2="193" stroke="var(--water)" strokeWidth="1.2" strokeDasharray="10 6" opacity="0.55" />
        <line x1="75" y1="28" x2="225" y2="28" stroke="var(--border)" strokeWidth="0.8" opacity="0.3" />
        <line x1="75" y1="272" x2="225" y2="272" stroke="var(--border)" strokeWidth="0.8" opacity="0.3" />

        <circle cx="105" cy="118" r="1.8" fill="var(--fire)" opacity="0.25" />
        <circle cx="150" cy="122" r="1.8" fill="var(--fire)" opacity="0.25" />
        <circle cx="195" cy="118" r="1.8" fill="var(--fire)" opacity="0.25" />
        <circle cx="105" cy="55" r="1.8" fill="var(--fire)" opacity="0.25" />
        <circle cx="150" cy="60" r="1.8" fill="var(--fire)" opacity="0.25" />
        <circle cx="195" cy="55" r="1.8" fill="var(--fire)" opacity="0.25" />
        <circle cx="105" cy="182" r="1.8" fill="var(--water)" opacity="0.25" />
        <circle cx="150" cy="178" r="1.8" fill="var(--water)" opacity="0.25" />
        <circle cx="195" cy="182" r="1.8" fill="var(--water)" opacity="0.25" />
        <circle cx="105" cy="245" r="1.8" fill="var(--water)" opacity="0.25" />
        <circle cx="150" cy="240" r="1.8" fill="var(--water)" opacity="0.25" />
        <circle cx="195" cy="245" r="1.8" fill="var(--water)" opacity="0.25" />

        <path d="M 83 23 L 95 23 L 95 32" fill="none" stroke="var(--water)" strokeWidth="0.8" opacity="0.3" strokeLinejoin="round" />
        <circle cx="95" cy="32" r="1.8" fill="var(--fire)" opacity="0.4" />
        <circle cx="83" cy="23" r="1.2" fill="var(--electric)" opacity="0.3" />
        <path d="M 217 23 L 205 23 L 205 32" fill="none" stroke="var(--water)" strokeWidth="0.8" opacity="0.3" strokeLinejoin="round" />
        <circle cx="205" cy="32" r="1.8" fill="var(--fire)" opacity="0.4" />
        <circle cx="217" cy="23" r="1.2" fill="var(--electric)" opacity="0.3" />
        <path d="M 83 277 L 95 277 L 95 268" fill="none" stroke="var(--water)" strokeWidth="0.8" opacity="0.3" strokeLinejoin="round" />
        <circle cx="95" cy="268" r="1.8" fill="var(--fire)" opacity="0.4" />
        <circle cx="83" cy="277" r="1.2" fill="var(--electric)" opacity="0.3" />
        <path d="M 217 277 L 205 277 L 205 268" fill="none" stroke="var(--water)" strokeWidth="0.8" opacity="0.3" strokeLinejoin="round" />
        <circle cx="205" cy="268" r="1.8" fill="var(--fire)" opacity="0.4" />
        <circle cx="217" cy="277" r="1.2" fill="var(--electric)" opacity="0.3" />

        <path
          d="M 175 105 C 155 118, 130 128, 115 135 C 125 148, 155 165, 190 200"
          fill="none"
          stroke="var(--fire)"
          strokeWidth="1.2"
          strokeDasharray="5 5"
          opacity="0.3"
          strokeLinecap="round"
        />

        {!reduce && (
          <>
            <line x1="128" y1="132" x2="118" y2="140" stroke="var(--fire)" strokeWidth="0.8" opacity="0.25" strokeLinecap="round" />
            <line x1="135" y1="126" x2="125" y2="136" stroke="var(--fire)" strokeWidth="0.6" opacity="0.15" strokeLinecap="round" />
            <line x1="145" y1="138" x2="135" y2="148" stroke="var(--fire)" strokeWidth="0.7" opacity="0.2" strokeLinecap="round" />
            <line x1="168" y1="168" x2="158" y2="178" stroke="var(--fire)" strokeWidth="0.6" opacity="0.15" strokeLinecap="round" />
          </>
        )}

        {!reduce && (
          <circle r="5" fill="var(--electric)" opacity="0.12"
            style={{
              offsetPath: "path('M 175 105 C 155 118, 130 128, 115 135 C 125 148, 155 165, 190 200')",
              offsetDistance: "0%",
              animation: "rally 4.5s ease-in-out infinite",
              animationDelay: "-0.4s",
            }}
          />
        )}
        {!reduce && (
          <circle r="3.5" fill="var(--fire)" opacity="0.08"
            style={{
              offsetPath: "path('M 175 105 C 155 118, 130 128, 115 135 C 125 148, 155 165, 190 200')",
              offsetDistance: "0%",
              animation: "rally 4.5s ease-in-out infinite",
              animationDelay: "-0.8s",
            }}
          />
        )}

        <g
          style={reduce ? {} : {
            offsetPath: "path('M 175 105 C 155 118, 130 128, 115 135 C 125 148, 155 165, 190 200')",
            offsetDistance: "0%",
            animation: "rally 4.5s ease-in-out infinite",
          }}
        >
          <ellipse cx="1" cy="13" rx="10" ry="3" fill="var(--ink)" opacity="0.12" filter="url(#vball-shadow)" />
          <circle cx="0" cy="0" r="10" fill="url(#vball-fill)" stroke="var(--border)" strokeWidth="0.5" opacity="0.95" />
          <circle cx="0" cy="0" r="10" fill="url(#vball-shade)" opacity="0.25" />
          <path d="M 0,-10 L 0,10" fill="none" stroke="var(--muted)" strokeWidth="0.8" opacity="0.45" strokeLinecap="round" />
          <path d="M -6.5,-7 C -2,-2, -2,2, -6.5,7" fill="none" stroke="var(--muted)" strokeWidth="0.8" opacity="0.35" strokeLinecap="round" />
          <path d="M 6.5,-7 C 2,-2, 2,2, 6.5,7" fill="none" stroke="var(--muted)" strokeWidth="0.8" opacity="0.35" strokeLinecap="round" />
          <ellipse cx="-3" cy="-3.5" rx="3.5" ry="2.5" fill="white" opacity="0.2" transform="rotate(-20, -3, -3.5)" />
        </g>

        <text
          x="150" y="265"
          textAnchor="middle"
          fontFamily="system-ui,-apple-system,sans-serif"
          fontWeight="800" fontSize="22"
          fill="var(--ink)" opacity="0.06"
          style={{ pointerEvents: "none", userSelect: "none" }}
        >
          R
        </text>
      </svg>

      {!reduce && (
        <style>{`
          @keyframes court-pulse { 0%,100% { opacity: 0.65; } 50% { opacity: 0.85; } }
          @keyframes net-pulse { 0%,100% { opacity: 0.7; stroke-width: 1.8; } 50% { opacity: 0.95; stroke-width: 2.2; } }
          @keyframes rally {
            0% { offset-distance: 0%; opacity: 1; }
            48% { offset-distance: 100%; opacity: 1; }
            52% { offset-distance: 100%; opacity: 0; }
            56% { offset-distance: 0%; opacity: 0; }
            62% { offset-distance: 0%; opacity: 1; }
            100% { offset-distance: 0%; opacity: 1; }
          }
        `}</style>
      )}
    </div>
  )
}
