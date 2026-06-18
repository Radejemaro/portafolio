import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"
import experienceData from "../data/experience.json"

export default function Experience() {
  const reduce = useReducedMotion()
  const { t } = useLang()

  return (
    <section id="experience" className="py-24 md:py-32" style={{ backgroundColor: "var(--surface)" }}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-pkmn-fire uppercase tracking-[0.2em]">
            {t("experience.titulo")}
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tighter" style={{ color: "var(--ink)" }}>
            {t("experience.titulo")}
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-0">
          {experienceData.map((item, i) => (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-8 pb-10 last:pb-0"
            >
              <div className="absolute left-[11px] top-2 bottom-0 w-px last:hidden" style={{ backgroundColor: "var(--border)" }} />
              <div
                className={`absolute left-0 top-2 w-[23px] h-[23px] rounded-full border-2 flex items-center justify-center ${
                  item.type === "work"
                    ? "border-pkmn-fire bg-pkmn-fire/10"
                    : "border-pkmn-water bg-pkmn-water/10"
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    item.type === "work" ? "bg-pkmn-fire" : "bg-pkmn-water"
                  }`}
                />
              </div>

              <div>
                <span className="font-mono text-xs text-muted">{t(item.period)}</span>
                <h3 className="mt-1 text-lg font-semibold" style={{ color: "var(--ink)" }}>
                  {t(item.role)}
                </h3>
                <p className="text-sm text-pkmn-electric">{t(item.company)}</p>
                {item.bullets && (
                  <ul className="mt-2 space-y-1.5">
                    {item.bullets.map((b, bi) => (
                      <li key={bi} className="text-sm text-muted leading-relaxed flex items-start gap-2">
                        <span className="mt-1.5 block w-1 h-1 rounded-full shrink-0 bg-pkmn-fire/50" />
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
    </section>
  )
}
