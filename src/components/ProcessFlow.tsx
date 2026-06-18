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

  return (
    <div className="mt-4">
      <button
        onClick={() => setOpen(!open)}
        className="text-xs font-mono text-pkmn-fire hover:text-pkmn-electric transition-colors"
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
            <div className="mt-4 flex flex-col gap-0 relative">
              {/* ponytail: vertical timeline connector */}
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-pkmn-fire/20" />

              {process.map((s, i) => (
                <div key={i} className="relative pl-7 pb-5 last:pb-0">
                  {/* node dot */}
                  <div
                    className={`absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 flex items-center justify-center ${
                      i === 0
                        ? "border-pkmn-fire bg-pkmn-fire/20"
                        : i === process.length - 1
                          ? "border-pkmn-grass bg-pkmn-grass/20"
                          : "border-pkmn-electric bg-pkmn-electric/20"
                    }`}
                  >
                    <div
                      className={`w-[5px] h-[5px] rounded-full ${
                        i === 0
                          ? "bg-pkmn-fire"
                          : i === process.length - 1
                            ? "bg-pkmn-grass"
                            : "bg-pkmn-electric"
                      }`}
                    />
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                    {/* ponytail: map step key to translated label */}
                    {s.step === "Problema" || s.step === "Problem"
                      ? t("projects.problema")
                      : s.step === "Enfoque" || s.step === "Approach"
                        ? t("projects.enfoque")
                        : s.step === "Solución" || s.step === "Solution"
                          ? t("projects.solucion")
                          : s.step === "Tecnologías" || s.step === "Technologies"
                            ? t("projects.tecnologias")
                            : s.step}
                  </span>

                  <p className="mt-1 text-xs text-muted leading-relaxed">{s.detail}</p>

                  {s.tags && s.tags.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {s.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-pkmn-fire/10 text-pkmn-fire font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
