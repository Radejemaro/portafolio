import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"

const interests = [
  { key: "about.interes.voleysala", icon: "volleyball" },
  { key: "about.interes.voleyplaya", icon: "beach" },
  { key: "about.interes.juegos", icon: "gamepad" },
  { key: "about.interes.pokemon", icon: "zap" },
  { key: "about.interes.tech", icon: "code" },
]

const iconSvgs: Record<string, React.ReactNode> = {
  volleyball: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pkmn-fire">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a12.3 12.3 0 0 1 4 9 12.3 12.3 0 0 1-4 9" />
      <path d="M12 2a12.3 12.3 0 0 0-4 9 12.3 12.3 0 0 0 4 9" />
      <path d="M2 12h20" />
    </svg>
  ),
  beach: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pkmn-water">
      <circle cx="12" cy="12" r="10" />
      <path d="M7 17c3-2 7-2 10 0" />
      <path d="M7 7c3 2 7 2 10 0" />
      <path d="M12 2v20" />
    </svg>
  ),
  gamepad: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pkmn-grass">
      <path d="M6 12h4m-2-2v4" />
      <path d="M15 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
      <path d="M18 11a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
      <rect x="2" y="6" width="20" height="12" rx="2" />
    </svg>
  ),
  zap: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pkmn-electric">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  code: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pkmn-psychic">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
}

export default function About() {
  const reduce = useReducedMotion()
  const { t } = useLang()

  return (
    <section id="about" className="py-24 md:py-32" style={{ backgroundColor: "var(--bg)" }}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid md:grid-cols-5 gap-12"
        >
          <div className="md:col-span-2">
            <div className="sticky top-24">
              <span className="font-mono text-xs text-pkmn-fire uppercase tracking-[0.2em]">
                {t("about.titulo")}
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tighter" style={{ color: "var(--ink)" }}>
                Ramon Macias
              </h2>
              <p className="mt-4 text-muted leading-relaxed text-sm">
                @Radejemaro
              </p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-6">
            <p className="text-base leading-relaxed text-muted">
              {t("about.bio")}
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              {interests.map((item) => (
                <span
                  key={item.key}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-muted"
                  style={{ backgroundColor: "var(--surface-elevated)", borderColor: "var(--border)" }}
                >
                  {iconSvgs[item.icon]}
                  {t(item.key)}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
