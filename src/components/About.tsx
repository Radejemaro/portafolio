import { motion, useReducedMotion } from "motion/react"
import profile from "../data/profile.json"

const interests = [
  { label: "Vóley sala", emoji: "🏐" },
  { label: "Vóley playa", emoji: "🏖️" },
  { label: "Videojuegos", emoji: "🎮" },
  { label: "Pokémon", emoji: "⚡" },
  { label: "Tecnología", emoji: "💻" },
]

export default function About() {
  const reduce = useReducedMotion()

  return (
    <section id="about" className="py-24 md:py-32">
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
                Sobre mí
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold text-ink tracking-tighter">
                {profile.name}
              </h2>
              <p className="mt-4 text-muted leading-relaxed text-sm">
                @{profile.handle}
              </p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-6">
            <p className="text-base leading-relaxed text-muted">
              {profile.bio}
            </p>
            <p className="text-base leading-relaxed text-muted">
              Actualmente en Hyatt Regency, mejorando mis habilidades con Laravel, MySQL y
              APIs REST. Próximo a graduarme en Junio 2026.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              {interests.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-elevated border border-white/5 text-sm text-muted"
                >
                  <span>{item.emoji}</span>
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
