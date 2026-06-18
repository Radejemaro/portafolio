import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"

export type Step = {
  step: string
  detail: string
  tags?: string[]
}

type ProcessFlowProps = {
  process: Step[]
}

export default function ProcessFlow({ process }: ProcessFlowProps) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()

  if (process.length === 0) return null

  const stepColors = ["var(--fire)", "var(--electric)", "var(--water)", "var(--grass)"]

  function stepLabel(s: Step) {
    return s.step === "Problema" || s.step === "Problem"
      ? t("projects.problema")
      : s.step === "Enfoque" || s.step === "Approach"
        ? t("projects.enfoque")
        : s.step === "Solución" || s.step === "Solution"
          ? t("projects.solucion")
          : s.step === "Tecnologías" || s.step === "Technologies"
            ? t("projects.tecnologias")
            : s.step
  }

  return (
    <div className="mt-4">
      <button
        onClick={() => setOpen(!open)}
        className="text-xs font-mono transition-colors"
        style={{ color: "var(--muted)" }}
      >
        {open ? "▲" : "▼"} {t("projects.detalle")}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 md:hidden">
              <div className="relative pl-7">
                <div className="absolute left-[7px] top-2 bottom-2 w-px" style={{ backgroundColor: stepColors[0] + "40" }} />
                {process.map((s, i) => (
                  <div key={i} className="relative pb-5 last:pb-0">
                    <div
                      className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: stepColors[i], backgroundColor: stepColors[i] + "20" }}
                    >
                      <div className="w-[5px] h-[5px] rounded-full" style={{ backgroundColor: stepColors[i] }} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em]" style={{ color: stepColors[i] }}>
                      {stepLabel(s)}
                    </span>
                    {s.detail && <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{t(s.detail)}</p>}
                    {s.tags && s.tags.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {s.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-1.5 py-0.5 rounded font-mono"
                            style={{ backgroundColor: stepColors[i] + "15", color: stepColors[i] }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden md:block mt-6">
              <div className="relative flex items-start justify-between">
                <svg
                  className="absolute top-3 left-0 w-full h-px pointer-events-none"
                  style={{ overflow: "visible" }}
                >
                  <line x1="0" y1="0" x2="100%" y2="0" stroke={stepColors[0] + "40"} strokeWidth="1" strokeDasharray="4 3" />
                </svg>
                {process.map((s, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center text-center relative px-2">
                    <div
                      className="w-6 h-6 rounded-full border-2 flex items-center justify-center relative z-10"
                      style={{ borderColor: stepColors[i], backgroundColor: stepColors[i] + "20" }}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: stepColors[i] }} />
                    </div>
                    <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em]" style={{ color: stepColors[i] }}>
                      {stepLabel(s)}
                    </span>
                    {s.detail && (
                      <p className="mt-1 text-[11px] leading-relaxed" style={{ color: "var(--muted)" }}>
                        {t(s.detail)}
                      </p>
                    )}
                    {s.tags && s.tags.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1 justify-center">
                        {s.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-1.5 py-0.5 rounded font-mono"
                            style={{ backgroundColor: stepColors[i] + "15", color: stepColors[i] }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}