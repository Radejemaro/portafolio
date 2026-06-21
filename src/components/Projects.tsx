import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"
import projectsData from "../data/projects.json"
import ProcessFlow from "./ProcessFlow"

// ponytail: 3 decorative icons mapped to fire/electric/water colours by index
const decorIcons = [
  <svg key="w" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--fire)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 22 7 22 17 12 22 2 17 2 7" />
    <circle cx="12" cy="12" r="2" />
    <line x1="12" y1="2" x2="12" y2="10" />
    <line x1="12" y1="14" x2="12" y2="22" />
  </svg>,
  <svg key="e" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--electric)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="9" y1="3" x2="9" y2="21" />
  </svg>,
  <svg key="u" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--water)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
    <line x1="2" y1="12" x2="22" y2="12" />
  </svg>,
]

export default function Projects() {
  const reduce = useReducedMotion()
  const { t } = useLang()

  return (
    <section id="projects" className="py-24 md:py-32" style={{ backgroundColor: "var(--bg)" }}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter" style={{ color: "var(--ink)" }}>
            {t("projects.titulo")}
          </h2>
          <p className="mt-3 text-muted max-w-lg mx-auto">
            {t("projects.desc")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {projectsData.map((project, i) => (
            <motion.div
              key={project.id}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`group p-6 rounded-2xl transition-all ${i === 0 ? "md:col-span-2" : "md:col-span-1"} hover:-translate-y-1 focus-visible:-translate-y-1`}
              style={{ backgroundColor: "var(--elevated)", borderColor: "var(--border)" }}
              whileHover={{ y: -4 }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-colors group-hover:brightness-125"
                style={{
                  backgroundColor: i === 0 ? "var(--brand-glow)" : i === 1 ? "oklch(0.75 0.18 95 / 0.15)" : "oklch(0.55 0.15 250 / 0.15)",
                }}
              >
                {decorIcons[i]}
              </div>

              <h3 className="text-lg font-semibold transition-colors group-hover:text-[var(--fire)]" style={{ color: "var(--ink)" }}>
                {project.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {t(project.description)}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-0.5 rounded font-mono"
                    style={{ backgroundColor: "var(--surface)", color: "var(--muted)" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-3">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono transition-colors hover:text-[var(--electric)]" style={{ color: "var(--water)" }}
                >
                  {t("projects.ver")} →
                </a>
              </div>

              {project.process && project.process.length > 0 && (
                <ProcessFlow process={project.process} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}