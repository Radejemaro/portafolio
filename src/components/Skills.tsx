import { motion, useReducedMotion } from "motion/react"
import skillsData from "../data/skills.json"

const categories = [
  { key: "backend", label: "Backend" },
  { key: "frontend", label: "Frontend" },
  { key: "database", label: "Bases de datos" },
  { key: "languages", label: "Lenguajes" },
  { key: "tools", label: "Herramientas" },
  { key: "design", label: "Diseño" },
  { key: "mobile", label: "Mobile" },
]

function skillImgUrl(slug: string) {
  return `https://cdn.simpleicons.org/${slug}/a1a1aa`
}

export default function Skills() {
  const reduce = useReducedMotion()

  return (
    <section id="skills" className="py-24 md:py-32 bg-surface">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-pkmn-fire uppercase tracking-[0.2em]">
            Tecnologías
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-ink tracking-tighter">
            Skills
          </h2>
        </motion.div>

        <div className="space-y-8">
          {categories.map((cat) => {
            const items = skillsData.filter((s) => s.category === cat.key)
            if (items.length === 0) return null
            return (
              <div key={cat.key}>
                <h3 className="font-mono text-xs text-muted uppercase tracking-[0.15em] mb-3">
                  {cat.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <motion.span
                      key={skill.name}
                      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.03, duration: 0.2 }}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-surface-elevated border border-white/5 text-sm text-muted hover:text-ink hover:border-pkmn-electric/30 transition-all"
                    >
                      <img
                        src={skillImgUrl(skill.icon)}
                        alt=""
                        width={16}
                        height={16}
                        className="shrink-0"
                        loading="lazy"
                      />
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
