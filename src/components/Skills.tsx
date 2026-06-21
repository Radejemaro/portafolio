import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"
import skillsData from "../data/skills.json"

// ponytail: brand colours keyed by skill name — one-to-one map, no external source needed
const colors: Record<string, string> = {
  React: "#61DAFB", TypeScript: "#3178C6", JavaScript: "#F7DF1E",
  "Tailwind CSS": "#06B6D4", Bootstrap: "#7952B3", HTML5: "#E34F26",
  CSS3: "#1572B6", "Node.js": "#5FA04E", Express: "#000000",
  PHP: "#777BB4", Laravel: "#FF2D20", Java: "#007396",
  "C#": "#239120", ".NET": "#512BD4", MySQL: "#4479A1",
  PostgreSQL: "#4169E1", MongoDB: "#47A248", Linux: "#FCC624",
  Docker: "#2496ED", Git: "#F05032", Bash: "#4EAA25",
  Postman: "#FF6C37", Jira: "#0052CC", Confluence: "#172B4D",
  Agile: "#0052CC", Figma: "#F24E1E", Android: "#3DDC84",
}

// Shows first letter of skill name on brand-colour background — no icon font required
function SkillIcon({ name, color }: { name: string; color: string }) {
  return (
    <span
      className="w-4 h-4 rounded text-[9px] font-bold flex items-center justify-center text-white shrink-0"
      style={{ backgroundColor: color }}
    >
      {name[0]}
    </span>
  )
}

const categories = [
  { key: "frontend", label: "skills.frontend" },
  { key: "backend", label: "skills.backend" },
  { key: "database", label: "skills.database" },
  { key: "languages", label: "skills.languages" },
  { key: "tools", label: "skills.tools" },
  { key: "qaops", label: "skills.qaops" },
  { key: "design", label: "skills.design" },
  { key: "mobile", label: "skills.mobile" },
]

const spans: Record<string, string> = {
  frontend: "md:col-span-2", backend: "md:col-span-1",
  database: "md:col-span-1", languages: "md:col-span-1",
  tools: "md:col-span-2", qaops: "md:col-span-1",
}

export default function Skills() {
  const reduce = useReducedMotion()
  const { t } = useLang()

  function SkillPill({ name, color, delay }: { name: string; color: string; delay: number }) {
    return (
      <motion.span
        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.2 }}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-all border cursor-default hover:-translate-y-0.5 focus-visible:-translate-y-0.5"
        style={{ backgroundColor: "var(--elevated)", borderColor: "var(--border)", color: "var(--muted)" }}
        whileHover={{ y: -2, borderColor: color }}
      >
        <SkillIcon name={name} color={color} />
        {name}
      </motion.span>
    )
  }

  function Category({ cat }: { cat: (typeof categories)[0] }) {
    const items = skillsData.filter((s) => s.category === cat.key)
    if (items.length === 0) return null
    return (
      <div className={spans[cat.key] || "md:col-span-1"}>
        <h3 className="font-mono text-xs text-muted uppercase tracking-[0.15em] mb-3">{t(cat.label)}</h3>
        <div className="flex flex-wrap gap-2">
          {items.map((s, i) => (
            <SkillPill key={s.name} name={s.name} color={colors[s.name] || "#888"} delay={i * 0.03} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <section id="skills" className="py-24 md:py-32" style={{ backgroundColor: "var(--surface)" }}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter" style={{ color: "var(--ink)" }}>
            {t("skills.titulo")}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-6">
          {categories.map((cat) => {
            if (cat.key === "design" || cat.key === "mobile") {
              if (cat.key === "design") return null
              const design = categories.find((c) => c.key === "design")!
              return (
                <div key="design-mobile" className="md:col-span-1 flex flex-col gap-6">
                  <Category cat={design} />
                  <Category cat={cat} />
                </div>
              )
            }
            return <Category key={cat.key} cat={cat} />
          })}
        </div>
      </div>
    </section>
  )
}