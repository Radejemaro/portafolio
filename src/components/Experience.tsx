import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"
import experienceData from "../data/experience.json"

export default function Experience() {
  const reduce = useReducedMotion()
  const { t } = useLang()

  return (
    <section id="experience" className="py-24 md:py-32 overflow-hidden" style={{ backgroundColor: "var(--surface)" }}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl md:text-4xl font-bold tracking-tighter mb-16"
          style={{ color: "var(--ink)" }}
        >
          {t("experience.titulo")}
        </motion.h2>

        <div className="md:hidden max-w-2xl mx-auto space-y-0">
          {experienceData.map((item, i) => (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: reduce ? 0 : i * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-8 pb-10 last:pb-0"
            >
              <div
                className="absolute left-[11px] top-2 bottom-0 w-px last:hidden"
                style={{ backgroundColor: "var(--border)" }}
              />
              <div
                className="absolute left-0 top-2 w-[23px] h-[23px] rounded-full border-2 flex items-center justify-center"
                style={{
                  borderColor: "var(--fire)",
                  backgroundColor: "color-mix(in oklch, var(--fire) 15%, transparent)",
                }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "var(--fire)" }}
                />
              </div>

              <div>
                <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                  {t(item.period)}
                </span>
                <h3 className="mt-1 text-lg font-semibold" style={{ color: "var(--ink)" }}>
                  {t(item.role)}
                </h3>
                <p className="text-sm" style={{ color: "var(--fire)" }}>
                  {t(item.company)}
                </p>
                {item.bullets && (
                  <ul className="mt-2 space-y-1.5">
                    {item.bullets.map((b, bi) => (
                      <li key={bi} className="text-sm text-muted leading-relaxed flex items-start gap-2">
                        <span className="mt-1.5 block w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: "var(--fire)" }} />
                        {t(b)}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="hidden md:block">
          <div className="flex gap-0 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-8"
            style={{ scrollbarWidth: "thin" }}
          >
            {experienceData.map((item, i) => (
              <motion.div
                key={i}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduce ? 0 : i * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="snap-start shrink-0 min-w-[340px] max-w-[380px] mr-8 last:mr-0"
              >
                <div className="relative h-8 mb-6">
                  <div className="absolute inset-x-0 top-1/2 h-px" style={{ backgroundColor: "var(--border)" }} />
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2"
                    style={{
                      borderColor: "var(--fire)",
                      backgroundColor: "color-mix(in oklch, var(--fire) 20%, transparent)",
                    }}
                  />
                </div>

                <div className="p-6 rounded-2xl border"
                  style={{
                    backgroundColor: "var(--elevated)",
                    borderColor: "var(--border)",
                  }}
                >
                  <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                    {t(item.period)}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold" style={{ color: "var(--ink)" }}>
                    {t(item.role)}
                  </h3>
                  <p className="text-sm" style={{ color: "var(--fire)" }}>
                    {t(item.company)}
                  </p>
                  {item.bullets && (
                    <ul className="mt-3 space-y-1.5">
                      {item.bullets.map((b, bi) => (
                        <li key={bi} className="text-sm text-muted leading-relaxed flex items-start gap-2">
                          <span className="mt-1.5 block w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: "var(--fire)" }} />
                          {t(b)}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
