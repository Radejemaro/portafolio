import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"
import ThemeToggle from "./ThemeToggle"

const links = [
  { key: "nav.inicio", href: "#hero" },
  { key: "nav.sobremi", href: "#about" },
  { key: "nav.skills", href: "#skills" },
  { key: "nav.proyectos", href: "#projects" },
  { key: "nav.experiencia", href: "#experience" },
  { key: "nav.contacto", href: "#contact" },
]

export default function Navbar() {
  const reduce = useReducedMotion()
  const { t, lang, setLang } = useLang()

  return (
    <nav
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b"
      style={{ backgroundColor: "var(--nav-bg)", borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#hero" className="font-mono text-sm text-pkmn-fire hover:text-pkmn-electric transition-colors">
          &gt; radejemaro_
        </a>

        <div className="flex items-center gap-4">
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
                  {t(link.key)}
                </a>
              </motion.li>
            ))}
          </ul>

          <div className="flex items-center gap-3 pl-4 border-l" style={{ borderColor: "var(--border)" }}>
            <button
              onClick={() => setLang(lang === "es" ? "en" : "en")}
              className="font-mono text-xs text-muted hover:text-ink transition-colors uppercase"
              aria-label="Toggle language"
            >
              {t(`lang.${lang === "es" ? "en" : "es"}`)}
            </button>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}
