import { motion, useReducedMotion } from "motion/react"
import projectsData from "../data/projects.json"

export default function Projects() {
  const reduce = useReducedMotion()

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-pkmn-fire uppercase tracking-[0.2em]">
            Trabajo
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-ink tracking-tighter">
            Proyectos
          </h2>
          <p className="mt-3 text-muted max-w-lg mx-auto">
            Proyectos personales y profesionales. Más en camino — este portafolio evoluciona conmigo.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projectsData.map((project, i) => (
            <motion.a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="group block p-6 rounded-xl bg-surface-elevated border border-white/5 hover:border-pkmn-fire/30 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-pkmn-fire/10 flex items-center justify-center mb-4 group-hover:bg-pkmn-fire/20 transition-colors">
                <span className="text-lg">&gt;_</span>
              </div>
              <h3 className="text-lg font-semibold text-ink group-hover:text-pkmn-fire transition-colors">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-0.5 rounded bg-zinc-800 text-muted font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
