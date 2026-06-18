import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"
import projectsData from "../data/projects.json"
import ProcessFlow from "./ProcessFlow"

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
          <span className="font-mono text-xs text-pkmn-fire uppercase tracking-[0.2em]">
            {t("projects.titulo")}
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tighter" style={{ color: "var(--ink)" }}>
            {t("projects.titulo")}
          </h2>
          <p className="mt-3 text-muted max-w-lg mx-auto">
            {t("projects.desc")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projectsData.map((project, i) => (
            <motion.div
              key={project.id}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="group block p-6 rounded-xl transition-all"
              style={{ backgroundColor: "var(--surface-elevated)", borderColor: "var(--border)" }}
            >
              <div className="w-10 h-10 rounded-lg bg-pkmn-fire/10 flex items-center justify-center mb-4 group-hover:bg-pkmn-fire/20 transition-colors">
                <span className="text-lg">&gt;_</span>
              </div>
              <h3 className="text-lg font-semibold group-hover:text-pkmn-fire transition-colors" style={{ color: "var(--ink)" }}>
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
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
                  className="text-xs font-mono text-pkmn-water hover:text-pkmn-electric transition-colors"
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
