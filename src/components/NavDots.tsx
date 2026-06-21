import { useState, useEffect, useRef, useCallback } from "react"
import { useLang } from "../i18n/useLang"

const sections = [
  { id: "hero", key: "nav.inicio" },
  { id: "about", key: "nav.sobremi" },
  { id: "services", key: "nav.servicios" },
  { id: "skills", key: "nav.skills" },
  { id: "projects", key: "nav.proyectos" },
  { id: "experience", key: "nav.experiencia" },
  { id: "contact", key: "nav.contacto" },
]

const allIds = sections.map((s) => s.id)

export default function NavDots() {
  const [active, setActive] = useState("hero")
  const { t } = useLang()
  // ponytail: Map in useRef avoids re-render on every IntersectionObserver callback
  const ratioMap = useRef<Map<string, number>>(new Map())

  useEffect(() => {
    const map = ratioMap.current
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        // Store latest intersection ratio per section in the ref map
        for (const e of entries) {
          map.set(e.target.id, e.intersectionRatio)
        }
        // Pick the section with the highest ratio at any moment
        // ponytail: O(n) scan — fine for 7 sections, IntersectionObserver is the bottleneck anyway
        let best = ""
        let bestRatio = 0
        for (const id of allIds) {
          const r = map.get(id) ?? 0
          if (r > bestRatio) {
            bestRatio = r
            best = id
          }
        }
        if (best) setActive(best)
      },
      // ponytail: 7 thresholds for smooth section detection; more thresholds = smoother but more callbacks
      { threshold: [0, 0.1, 0.2, 0.3, 0.5, 0.7, 1] },
    )
    for (const el of els) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const scrollTo = useCallback((id: string) => {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }
  }, [])

  return (
    <nav
      className="fixed right-3 md:right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-3"
      aria-label="Section navigation"
    >
      {sections.map((s) => {
        const isActive = s.id === active
        return (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            className="group relative flex items-center justify-center"
            aria-label={t(s.key)}
          >
            {/* Active dot: larger (10px) with fire glow; inactive: 6px border colour */}
            <span
              className="block rounded-full transition-all duration-300"
              style={{
                width: isActive ? 10 : 6,
                height: isActive ? 10 : 6,
                backgroundColor: isActive ? "var(--fire)" : "var(--border)",
                boxShadow: isActive ? "0 0 8px var(--fire)" : "none",
              }}
            />
            {/* Tooltip on hover: absolute positioned left of the dot */}
            <span className="absolute right-full mr-3 px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none"
              style={{ backgroundColor: "var(--elevated)", color: "var(--muted)", border: "1px solid var(--border)" }}
            >
              {t(s.key)}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
