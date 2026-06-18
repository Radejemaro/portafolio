import { motion, useReducedMotion } from "motion/react"

const links = [
  { label: "Inicio", href: "#hero" },
  { label: "Sobre mí", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Proyectos", href: "#projects" },
  { label: "Experiencia", href: "#experience" },
  { label: "Contacto", href: "#contact" },
]

export default function Navbar() {
  const reduce = useReducedMotion()

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#hero" className="font-mono text-sm text-pkmn-fire hover:text-pkmn-electric transition-colors">
          &gt; radejemaro_
        </a>
        <ul className="hidden md:flex items-center gap-6">
          {links.map((link, i) => (
            <motion.li
              key={link.href}
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <a
                href={link.href}
                className="text-sm text-muted hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
