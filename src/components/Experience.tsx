import { useState, useEffect, useRef } from "react"
import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"
import experienceData from "../data/experience.json"

export default function Experience() {
  const reduce = useReducedMotion()
  const { t } = useLang()
  const [selected, setSelected] = useState<number | null>(null)
  const [lineVisible, setLineVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Trigger SVG stroke-dashoffset draw once when section enters viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLineVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // ponytail: fire/electric/water/grass = Pokémon starter cycle for visual variety
  const stepColors = ["var(--fire)", "var(--electric)", "var(--water)", "var(--grass)"]
  // SVG connector: 3 Bézier segments forming a zigzag between alternating left/right nodes
  const pathD = "M 15 15 C 65 15, 65 40, 85 40 M 85 40 C 35 40, 35 65, 15 65 M 15 65 C 65 65, 65 90, 85 90"

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--surface)" }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl md:text-4xl font-bold tracking-tighter mb-16 text-center"
          style={{ color: "var(--ink)" }}
        >
          {t("experience.titulo")}
        </motion.h2>

        {/* ponytail: reduce-motion fallback = flat static cards, no SVG connector, no animation */}
        {reduce ? (
          <div className="space-y-8 max-w-3xl mx-auto">
            {experienceData.map((item, i) => (
              <div key={i} className="p-6 rounded-2xl border" style={{ backgroundColor: "var(--elevated)", borderColor: "var(--border)" }}>
                <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>{t(item.period)}</span>
                <h3 className="mt-1 text-lg font-semibold" style={{ color: "var(--ink)" }}>{t(item.role)}</h3>
                <p className="text-sm" style={{ color: stepColors[i] }}>{t(item.company)}</p>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="hidden md:block relative max-w-4xl mx-auto">
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                style={{ opacity: lineVisible ? 1 : 0, transition: "opacity 0.6s ease" }}
              >
                {/* Connector path: stroke-dashoffset transition draws the line on scroll */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset={lineVisible ? 0 : 100}
                  style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.16, 1, 0.3, 1)" }}
                />
                {/* Segment connectors: each Bézier segment draws with staggered delay */}
                {[0, 1, 2].map((i) => {
                  const x1 = i % 2 === 0 ? 35 : 65
                  const y1 = 15 + i * 25
                  const x2 = i % 2 === 0 ? 65 : 35
                  const y2 = 15 + (i + 1) * 25
                  return (
                    <path
                      key={i}
                      d={`M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`}
                      fill="none"
                      stroke={stepColors[i % stepColors.length]}
                      strokeWidth="0.6"
                      strokeLinecap="round"
                      pathLength="100"
                      strokeDasharray="100"
                      strokeDashoffset={lineVisible ? 0 : 100}
                      style={{ transition: `stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.3}s` }}
                    />
                  )
                })}
              </svg>

              <div className="relative grid grid-cols-2 gap-x-12 gap-y-20" style={{ paddingTop: "2%", paddingBottom: "2%" }}>
                {experienceData.map((item, i) => {
                  const open = selected === i
                  return (
                    <div
                      key={i}
                      className={i % 2 === 0 ? "col-start-1 justify-self-start text-right" : "col-start-2 justify-self-end text-left"}
                      style={{ width: "85%" }}
                    >
                      <button
                        onClick={() => setSelected(open ? null : i)}
                        className="group text-left w-full"
                      >
                        <div
                          className="inline-flex items-center gap-2 mb-3"
                          style={{ flexDirection: i % 2 === 0 ? "row-reverse" : "row" }}
                        >
                          <span
                            className="w-3 h-3 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-125"
                            style={{ backgroundColor: stepColors[i] }}
                          />
                          <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                            {t(item.period)}
                          </span>
                        </div>

                        <div
                          className="p-5 rounded-2xl border transition-all duration-300"
                          style={{
                            backgroundColor: open ? `color-mix(in oklch, ${stepColors[i]} 6%, transparent)` : "var(--elevated)",
                            borderColor: open ? stepColors[i] : "var(--border)",
                          }}
                        >
                          <h3 className="text-lg font-semibold" style={{ color: "var(--ink)" }}>
                            {t(item.role)}
                          </h3>
                          <p className="text-sm font-medium" style={{ color: stepColors[i] }}>
                            {t(item.company)}
                          </p>

                          <div
                            className="overflow-hidden transition-all duration-300"
                            style={{ maxHeight: open ? "500px" : "0", opacity: open ? 1 : 0 }}
                          >
                            {item.bullets && (
                              <ul className="mt-3 space-y-2">
                                {item.bullets.map((b, bi) => (
                                  <li key={bi} className="text-sm leading-relaxed flex items-start gap-2" style={{ color: "var(--muted)" }}>
                                    <span className="mt-1.5 block w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: stepColors[i] }} />
                                    {t(b)}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>

                          <span
                            className="inline-block mt-2 text-[11px] font-mono transition-opacity"
                            style={{ color: "var(--muted)", opacity: open ? 0 : 0.5 }}
                          >
                            {open ? "" : "▼"}
                          </span>
                        </div>
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="md:hidden space-y-0 max-w-2xl mx-auto">
              {experienceData.map((item, i) => {
                const open = selected === i
                return (
                  <div key={i} className="relative pl-8 pb-6 last:pb-0">
                    <div className="absolute left-[11px] top-2 bottom-0 w-px last:hidden" style={{ backgroundColor: "var(--border)" }} />
                    <div
                      className="absolute left-0 top-2 w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
                      style={{ borderColor: stepColors[i], backgroundColor: `color-mix(in oklch, ${stepColors[i]} 15%, transparent)` }}
                      onClick={() => setSelected(open ? null : i)}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: stepColors[i] }} />
                    </div>

                    <button
                      onClick={() => setSelected(open ? null : i)}
                      className="text-left w-full"
                    >
                      <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>{t(item.period)}</span>
                      <h3 className="mt-0.5 text-base font-semibold" style={{ color: "var(--ink)" }}>{t(item.role)}</h3>
                      <p className="text-sm" style={{ color: stepColors[i] }}>{t(item.company)}</p>

                      <div
                        className="overflow-hidden transition-all duration-300"
                        style={{ maxHeight: open ? "500px" : "0", opacity: open ? 1 : 0 }}
                      >
                        {item.bullets && (
                          <ul className="mt-2 space-y-1.5">
                            {item.bullets.map((b, bi) => (
                              <li key={bi} className="text-sm leading-relaxed flex items-start gap-2" style={{ color: "var(--muted)" }}>
                                <span className="mt-1.5 block w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: stepColors[i] }} />
                                {t(b)}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </button>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
