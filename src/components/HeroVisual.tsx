import { useReducedMotion } from "motion/react"

export default function HeroVisual() {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <div className="w-80 h-80">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <defs>
            <radialGradient id="static-bg">
              <stop offset="0%" stopColor="var(--fire)" stopOpacity="0.3" />
              <stop offset="40%" stopColor="var(--electric)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="var(--water)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="180" fill="url(#static-bg)" />
          <polygon points="200,25 324,76 375,200 324,324 200,375 76,324 25,200 76,76" fill="none" stroke="var(--fire)" strokeWidth="1" opacity="0.35" />
          <polygon points="200,70 313,135 313,265 200,330 87,265 87,135" fill="none" stroke="var(--electric)" strokeWidth="1" opacity="0.35" />
          <polygon points="200,157 237,178 237,222 200,243 163,222 163,178" fill="none" stroke="var(--fire)" strokeWidth="1" opacity="0.35" />
          <path d="M 30 350 Q 200 50 370 30" fill="none" stroke="var(--electric)" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.4" />
          <circle cx="200" cy="200" r="30" fill="var(--fire)" opacity="0.25" />
          <circle cx="200" cy="200" r="6" fill="var(--fire)" opacity="0.6" />
          <polyline points="120,120 135,145 125,150 145,175 135,180 155,205" fill="none" stroke="var(--electric)" strokeWidth="1.5" opacity="0.5" />
          <path d="M 50 85 L 85 85 L 85 30" fill="none" stroke="var(--water)" strokeWidth="0.75" opacity="0.35" />
          <path d="M 350 315 L 315 315 L 315 370" fill="none" stroke="var(--water)" strokeWidth="0.75" opacity="0.35" />
        </svg>
      </div>
    )
  }

  return (
    <div className="relative w-80 h-80">
      <style>{`
        @keyframes spin-slow { to { transform: rotate(360deg); } }
        @keyframes spin-medium { to { transform: rotate(-360deg); } }
        @keyframes spin-fast { to { transform: rotate(360deg); } }
        @keyframes orbit-a { to { transform: rotate(360deg); } }
        @keyframes orbit-b { to { transform: rotate(-360deg); } }
        @keyframes pulse-center {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.18); }
        }
        @keyframes ball-move {
          0% { offset-distance: 0%; }
          100% { offset-distance: 100%; }
        }
        @keyframes ball-breathe {
          0%, 100% { opacity: 0.4; r: 3; }
          50% { opacity: 0.9; r: 4.5; }
        }
        @keyframes bolt-glow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.85; }
        }
        @keyframes node-pulse {
          0%, 100% { opacity: 0.3; r: 1.5; }
          50% { opacity: 0.8; r: 2.5; }
        }
      `}</style>
      <svg viewBox="0 0 400 400" className="w-full h-full">
        <defs>
          <radialGradient id="bg-glow">
            <stop offset="0%" stopColor="var(--fire)" stopOpacity="0.18" />
            <stop offset="35%" stopColor="var(--electric)" stopOpacity="0.1" />
            <stop offset="100%" stopColor="var(--water)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="octagon-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--fire)" />
            <stop offset="50%" stopColor="var(--electric)" />
            <stop offset="100%" stopColor="var(--water)" />
          </linearGradient>
          <radialGradient id="center-glow">
            <stop offset="0%" stopColor="var(--fire)" stopOpacity="0.95" />
            <stop offset="50%" stopColor="var(--electric)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--water)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="200" cy="200" r="185" fill="url(#bg-glow)" />

        <g style={{ transformOrigin: "200px 200px", animation: "spin-slow 25s linear infinite" }}>
          <polygon
            points="200,25 324,76 375,200 324,324 200,375 76,324 25,200 76,76"
            fill="none" stroke="url(#octagon-grad)" strokeWidth="2" opacity="0.6"
          />
          <polygon
            points="200,40 313,87 360,200 313,313 200,360 87,313 40,200 87,87"
            fill="none" stroke="var(--water)" strokeWidth="0.5" opacity="0.25"
          />
        </g>

        <g style={{ transformOrigin: "200px 200px", animation: "spin-medium 18s linear infinite" }}>
          <polygon
            points="200,70 313,135 313,265 200,330 87,265 87,135"
            fill="none" stroke="var(--electric)" strokeWidth="1.5" opacity="0.5"
          />
          <polygon
            points="200,114 275,157 275,243 200,286 125,243 125,157"
            fill="none" stroke="var(--electric)" strokeWidth="1" opacity="0.35"
          />
          <line x1="200" y1="70" x2="200" y2="114" stroke="var(--electric)" strokeWidth="0.5" opacity="0.3" />
          <line x1="313" y1="135" x2="275" y2="157" stroke="var(--electric)" strokeWidth="0.5" opacity="0.3" />
          <line x1="313" y1="265" x2="275" y2="243" stroke="var(--electric)" strokeWidth="0.5" opacity="0.3" />
          <line x1="200" y1="330" x2="200" y2="286" stroke="var(--electric)" strokeWidth="0.5" opacity="0.3" />
          <line x1="87" y1="265" x2="125" y2="243" stroke="var(--electric)" strokeWidth="0.5" opacity="0.3" />
          <line x1="87" y1="135" x2="125" y2="157" stroke="var(--electric)" strokeWidth="0.5" opacity="0.3" />

          <polyline
            points="170,130 180,150 172,155 188,175 180,180 196,200"
            fill="none" stroke="var(--electric)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" opacity="0.5"
            style={{ animation: "bolt-glow 2.5s ease-in-out infinite" }}
          />
        </g>

        <g style={{ transformOrigin: "200px 200px", animation: "spin-fast 12s linear infinite" }}>
          <polygon
            points="200,157 237,178 237,222 200,243 163,222 163,178"
            fill="none" stroke="var(--fire)" strokeWidth="1" opacity="0.6"
          />
          <line x1="200" y1="157" x2="200" y2="243" stroke="var(--fire)" strokeWidth="0.5" opacity="0.25" />
          <line x1="237" y1="178" x2="163" y2="222" stroke="var(--fire)" strokeWidth="0.5" opacity="0.25" />
          <line x1="237" y1="222" x2="163" y2="178" stroke="var(--fire)" strokeWidth="0.5" opacity="0.25" />
        </g>

        <path d="M 55 110 Q 100 70 170 90" fill="none" stroke="var(--electric)" strokeWidth="1" opacity="0.35" strokeDasharray="6 4" />
        <path d="M 345 290 Q 300 330 230 310" fill="none" stroke="var(--electric)" strokeWidth="1" opacity="0.35" strokeDasharray="6 4" />
        <path d="M 70 310 Q 110 350 180 320" fill="none" stroke="var(--water)" strokeWidth="1" opacity="0.25" strokeDasharray="6 4" />
        <path d="M 330 90 Q 290 50 220 80" fill="none" stroke="var(--water)" strokeWidth="1" opacity="0.25" strokeDasharray="6 4" />

        <line x1="55" y1="110" x2="55" y2="110" stroke="var(--fire)" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        <line x1="345" y1="290" x2="345" y2="290" stroke="var(--fire)" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        <line x1="70" y1="310" x2="70" y2="310" stroke="var(--electric)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
        <line x1="330" y1="90" x2="330" y2="90" stroke="var(--electric)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />

        <circle r="3.5" fill="var(--fire)" opacity="0.8"
          style={{ offsetPath: "path('M 30 350 Q 200 50 370 30')", offsetDistance: "0%", animation: "ball-move 5s linear infinite" }}
        />
        <path d="M 30 350 Q 200 50 370 30" fill="none" stroke="var(--electric)" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />

        <polyline
          points="120,120 135,145 125,150 145,175 135,180 155,205"
          fill="var(--electric)" fillOpacity="0.08"
          stroke="var(--electric)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" opacity="0.6"
          style={{ animation: "bolt-glow 3s ease-in-out infinite" }}
        />

        <path d="M 50 85 L 82 85 L 82 30" fill="none" stroke="var(--water)" strokeWidth="1" opacity="0.3" strokeLinejoin="round" />
        <circle cx="50" cy="85" r="2" fill="var(--electric)" opacity="0.6" style={{ animation: "node-pulse 3s ease-in-out infinite 0s" }} />
        <circle cx="82" cy="85" r="1.5" fill="var(--fire)" opacity="0.4" style={{ animation: "node-pulse 3s ease-in-out infinite 1s" }} />
        <circle cx="82" cy="30" r="2" fill="var(--electric)" opacity="0.6" style={{ animation: "node-pulse 3s ease-in-out infinite 2s" }} />

        <path d="M 350 315 L 318 315 L 318 370" fill="none" stroke="var(--water)" strokeWidth="1" opacity="0.3" strokeLinejoin="round" />
        <circle cx="350" cy="315" r="2" fill="var(--electric)" opacity="0.6" style={{ animation: "node-pulse 3s ease-in-out infinite 1.5s" }} />
        <circle cx="318" cy="315" r="1.5" fill="var(--fire)" opacity="0.4" style={{ animation: "node-pulse 3s ease-in-out infinite 0.5s" }} />
        <circle cx="318" cy="370" r="2" fill="var(--electric)" opacity="0.6" style={{ animation: "node-pulse 3s ease-in-out infinite 2.5s" }} />

        <g style={{ transformOrigin: "200px 200px", animation: "orbit-a 10s linear infinite" }}>
          <circle cx="200" cy="45" r="3" fill="var(--fire)" opacity="0.7" />
          <circle cx="200" cy="355" r="2" fill="var(--electric)" opacity="0.5" />
        </g>

        <g style={{ transformOrigin: "200px 200px", animation: "orbit-b 14s linear infinite" }}>
          <circle cx="345" cy="200" r="2.5" fill="var(--water)" opacity="0.6" />
          <circle cx="55" cy="200" r="2" fill="var(--fire)" opacity="0.4" />
        </g>

        <g style={{ transformOrigin: "200px 200px", animation: "orbit-a 16s linear infinite" }}>
          <circle cx="200" cy="60" r="1.5" fill="var(--electric)" opacity="0.4" />
        </g>

        <g style={{ transformOrigin: "200px 200px", animation: "orbit-b 11s linear infinite" }}>
          <circle cx="335" cy="200" r="1.5" fill="var(--fire)" opacity="0.4" />
        </g>

        <g style={{ transformOrigin: "200px 200px", animation: "pulse-center 3s ease-in-out infinite" }}>
          <circle cx="200" cy="200" r="30" fill="url(#center-glow)" />
        </g>

        <circle cx="200" cy="200" r="7" fill="var(--fire)" opacity="0.9" />
      </svg>
    </div>
  )
}
