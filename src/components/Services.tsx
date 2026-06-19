import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"
import servicesData from "../data/services.json"

// ponytail: SVG icon map as ReactNode — no external icon lib needed
const icons: Record<string, React.ReactNode> = {
  code: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  test: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
    </svg>
  ),
  server: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  ),
  palette: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13.5" cy="6.5" r="0.5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r="0.5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r="0.5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r="0.5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-1 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-5.5-4.5-10-10-10z" />
    </svg>
  ),
}

// ponytail: static array gives first card double width for visual hierarchy
const serviceGridSpans = [
  "md:col-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
]

export default function Services() {
  const reduce = useReducedMotion()
  const { t } = useLang()

  return (
    <section id="services" className="py-24 md:py-32" style={{ backgroundColor: "var(--bg)" }}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter" style={{ color: "var(--ink)" }}>
            {t("services.titulo")}
          </h2>
          <p className="mt-2 max-w-lg" style={{ color: "var(--muted)" }}>
            {t("services.desc")}
          </p>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {servicesData.map((svc, i) => (
            <motion.div
              key={svc.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: reduce ? 0 : i * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`${serviceGridSpans[i]} group p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
              style={{
                backgroundColor: "var(--elevated)",
                borderColor: "var(--border)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300 group-hover:shadow-md"
                style={{ backgroundColor: "var(--brand-glow)", color: "var(--fire)" }}
              >
                {icons[svc.icon]}
              </div>
              <h3 className="text-lg font-semibold" style={{ color: "var(--ink)" }}>
                {t(svc.titleKey)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {t(svc.descKey)}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {svc.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-0.5 rounded-full font-mono"
                    style={{ backgroundColor: "var(--brand-glow)", color: "var(--fire)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
