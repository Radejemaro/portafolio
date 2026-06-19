import { useReducedMotion } from "motion/react"

// ponytail: SVG volleyball court as hero visual. Layout uses fire boundary / electric zigzag net / water attack lines.
// Circuit traces at corners = tech reference. Ball trajectory = spike play. No JS path calculations — pure inline SVG.
export default function HeroVisual() {
  const reduce = useReducedMotion()

  return (
    <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
      <svg viewBox="0 0 300 300" className="w-full h-full">
        <defs>
          <radialGradient id="vcourt-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--fire)" stopOpacity="0.12" />
            <stop offset="50%" stopColor="var(--electric)" stopOpacity="0.05" />
            <stop offset="100%" stopColor="var(--bg)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="vball-fill" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#f5efe8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#e8e0d8" stopOpacity="0.95" />
          </radialGradient>
          <filter id="vsoft-glow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Background glow */}
        <rect x="28" y="18" width="244" height="264" rx="10" fill="url(#vcourt-glow)" />

        {/* Court surface */}
        <rect x="28" y="18" width="244" height="264" rx="6" fill="var(--elevated)" fillOpacity="0.25" />

        {/* Court boundary */}
        <rect x="28" y="18" width="244" height="264" rx="6" fill="none" stroke="var(--fire)" strokeWidth="2" opacity="0.7" />

        {/* Center line */}
        <line x1="28" y1="150" x2="272" y2="150" stroke="var(--border)" strokeWidth="1" strokeDasharray="8 6" opacity="0.45" />

        {/* Net — zigzag doubles as lightning bolt (Pokémon reference) */}
        <polyline
          points="26,145 44,151 62,139 80,151 98,139 116,151 134,139 152,151 170,139 188,151 206,139 224,151 242,139 260,151 274,145"
          fill="none" stroke="var(--electric)" strokeWidth="1.8" opacity="0.8"
          strokeLinecap="round" strokeLinejoin="round"
          filter={reduce ? undefined : "url(#vsoft-glow)"}
          style={reduce ? {} : { animation: "net-pulse 3.5s ease-in-out infinite" }}
        />

        {/* Net posts */}
        <line x1="28" y1="122" x2="28" y2="178" stroke="var(--muted)" strokeWidth="2.5" opacity="0.5" strokeLinecap="round" />
        <line x1="272" y1="122" x2="272" y2="178" stroke="var(--muted)" strokeWidth="2.5" opacity="0.5" strokeLinecap="round" />

        {/* Attack lines — water color for technical depth */}
        <line x1="28" y1="85" x2="272" y2="85" stroke="var(--water)" strokeWidth="1.2" strokeDasharray="12 7" opacity="0.55" />
        <line x1="28" y1="215" x2="272" y2="215" stroke="var(--water)" strokeWidth="1.2" strokeDasharray="12 7" opacity="0.55" />

        {/* Service zone markers */}
        <line x1="28" y1="36" x2="272" y2="36" stroke="var(--border)" strokeWidth="0.8" opacity="0.3" />
        <line x1="28" y1="264" x2="272" y2="264" stroke="var(--border)" strokeWidth="0.8" opacity="0.3" />

        {/* Circuit traces — 4 corners. Tech reference: PCB traces in court bounds */}
        {/* ponytail: repeated block, map() would be over-engineering for 4 corners */}
        <path d="M 36 26 L 56 26 L 56 40" fill="none" stroke="var(--water)" strokeWidth="1" opacity="0.35" strokeLinejoin="round" />
        <circle cx="56" cy="40" r="2.5" fill="var(--fire)" opacity="0.55" />
        <circle cx="36" cy="26" r="1.5" fill="var(--electric)" opacity="0.4" />

        <path d="M 264 26 L 244 26 L 244 40" fill="none" stroke="var(--water)" strokeWidth="1" opacity="0.35" strokeLinejoin="round" />
        <circle cx="244" cy="40" r="2.5" fill="var(--fire)" opacity="0.55" />
        <circle cx="264" cy="26" r="1.5" fill="var(--electric)" opacity="0.4" />

        <path d="M 36 274 L 56 274 L 56 260" fill="none" stroke="var(--water)" strokeWidth="1" opacity="0.35" strokeLinejoin="round" />
        <circle cx="56" cy="260" r="2.5" fill="var(--fire)" opacity="0.55" />
        <circle cx="36" cy="274" r="1.5" fill="var(--electric)" opacity="0.4" />

        <path d="M 264 274 L 244 274 L 244 260" fill="none" stroke="var(--water)" strokeWidth="1" opacity="0.35" strokeLinejoin="round" />
        <circle cx="244" cy="260" r="2.5" fill="var(--fire)" opacity="0.55" />
        <circle cx="264" cy="274" r="1.5" fill="var(--electric)" opacity="0.4" />

        {/* Spike trajectory — approach arc */}
        <path
          d="M 70 40 C 82 72, 88 100, 106 128"
          fill="none" stroke="var(--fire)" strokeWidth="1.5" strokeDasharray="6 5" opacity="0.4"
          strokeLinecap="round"
        />

        {/* Spike trajectory — landing arc */}
        <path
          d="M 106 128 C 124 142, 150 152, 188 168"
          fill="none" stroke="var(--fire)" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.25"
          strokeLinecap="round"
        />

        {/* Speed lines — Haikyū!! intensity reference, only on !reduce */}
        {!reduce && (
          <>
            <line x1="82" y1="76" x2="96" y2="96" stroke="var(--fire)" strokeWidth="1" opacity="0.3" strokeLinecap="round" />
            <line x1="86" y1="64" x2="104" y2="86" stroke="var(--fire)" strokeWidth="0.7" opacity="0.2" strokeLinecap="round" />
            <line x1="74" y1="86" x2="90" y2="106" stroke="var(--fire)" strokeWidth="0.7" opacity="0.15" strokeLinecap="round" />
            <line x1="126" y1="140" x2="140" y2="150" stroke="var(--fire)" strokeWidth="0.8" opacity="0.2" strokeLinecap="round" />
            <line x1="134" y1="134" x2="150" y2="144" stroke="var(--fire)" strokeWidth="0.6" opacity="0.12" strokeLinecap="round" />
          </>
        )}

        {/* Volleyball — 3 curved seam lines for panel recognition */}
        <g transform="translate(106,128)">
          <circle cx="0" cy="0" r="11" fill="url(#vball-fill)" stroke="var(--border)" strokeWidth="0.6" opacity="0.9" />
          <path d="M -7.5,-6.5 Q 0,0 7.5,-6.5" fill="none" stroke="var(--muted)" strokeWidth="1" opacity="0.5" strokeLinecap="round" />
          <path d="M -7.5,6.5 Q 0,0 7.5,6.5" fill="none" stroke="var(--muted)" strokeWidth="1" opacity="0.5" strokeLinecap="round" />
          <path d="M 0,-11 L 0,11" fill="none" stroke="var(--muted)" strokeWidth="1" opacity="0.5" strokeLinecap="round" />
          <circle cx="-3" cy="-3" r="1" fill="var(--border)" opacity="0.15" />
        </g>

        {/* Trail dot — CSS offset-path approach avoids JS path calculation */}
        {!reduce && (
          <circle r="4" fill="var(--fire)" opacity="0.55" filter="url(#vsoft-glow)"
            style={{
              offsetPath: "path('M 70 40 C 82 72, 88 100, 106 128')",
              offsetDistance: "0%",
              animation: "trail-ball 2.8s ease-in-out infinite"
            }}
          />
        )}

        {/* "R" monogram watermark */}
        <text
          x="258" y="268"
          textAnchor="end"
          fontFamily="system-ui,-apple-system,sans-serif"
          fontWeight="800" fontSize="24"
          fill="var(--ink)" opacity="0.07"
          style={{ pointerEvents: "none", userSelect: "none" }}
        >
          R
        </text>
      </svg>

      {/* ponytail: inline keyframes avoid external CSS file for two simple animations */ }
      {!reduce && (
        <style>{`
          @keyframes net-pulse { 0%,100% { opacity: 0.65; stroke-width: 1.6; } 50% { opacity: 0.95; stroke-width: 2; } }
          @keyframes trail-ball { 0% { offset-distance: 0%; } 100% { offset-distance: 100%; } }
        `}</style>
      )}
    </div>
  )
}
