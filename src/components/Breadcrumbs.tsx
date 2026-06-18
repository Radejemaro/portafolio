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

export default function Breadcrumbs() {
  const [active, setActive] = useState("hero")
  const { t } = useLang()
  const ratioMap = useRef<Map<string, number>>(new Map())

  useEffect(() => {
    const map = ratioMap.current
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          map.set(e.target.id, e.intersectionRatio)
        }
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
      { threshold: [0, 0.1, 0.2, 0.3, 0.5, 0.7, 1] },
    )
    for (const el of els) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }, [])

  const activeIndex = sections.findIndex((s) => s.id === active)

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-2rem)] pointer-events-none">
      <nav
        className="pointer-events-auto flex items-center gap-1 px-3 py-1.5 md:px-4 md:py-2 rounded-full backdrop-blur-2xl border text-[10px] md:text-xs font-mono overflow-x-auto"
        style={{ backgroundColor: "var(--nav-bg)", borderColor: "var(--border)" }}
      >
        {sections.map((s, i) => {
          const past = i < activeIndex
          const current = i === activeIndex
          const show =
            past || current || i === activeIndex + 1 || i === sections.length - 1
          return (
            <span key={s.id} className="flex items-center gap-1 shrink-0">
              {i > 0 && (
                <span className="text-muted/40 select-none shrink-0">/</span>
              )}
              {show ? (
                <button
                  onClick={() => scrollTo(s.id)}
                  className="transition-colors duration-200 whitespace-nowrap leading-none py-0.5"
                  style={{
                    color: current
                      ? "var(--fire)"
                      : past
                        ? "var(--ink)"
                        : "var(--muted)",
                    fontWeight: current ? 600 : 400,
                  }}
                >
                  {t(s.key)}
                </button>
              ) : (
                <span className="text-muted select-none">...</span>
              )}
            </span>
          )
        })}
      </nav>
    </div>
  )
}
