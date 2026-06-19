import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"
import ThemeToggle from "./ThemeToggle"

const links = [
  { key: "nav.inicio", href: "#hero" },
  { key: "nav.sobremi", href: "#about" },
  { key: "nav.servicios", href: "#services" },
  { key: "nav.skills", href: "#skills" },
  { key: "nav.proyectos", href: "#projects" },
  { key: "nav.experiencia", href: "#experience" },
  { key: "nav.contacto", href: "#contact" },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduce = useReducedMotion()
  const { t, lang, setLang } = useLang()

  return (
    <>
      <nav className="fixed top-4 inset-x-0 z-50 mx-auto max-w-5xl px-4">
        <div
          className="flex items-center justify-between px-5 py-3 rounded-full backdrop-blur-2xl border"
          style={{
            backgroundColor: "var(--nav-bg)",
            borderColor: "var(--border)",
          }}
        >
          <a href="#hero" className="font-mono text-lg font-bold" style={{ color: "var(--fire)" }}>
            R.
          </a>

          <ul className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative text-sm text-muted hover:text-ink transition-colors duration-200"
                >
                  {t(link.key)}
                  {/* ponytail: clip-path underline slides in on hover — no extra elements needed */}
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-px transition-all duration-300 [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0_0_0_0)]"
                    style={{ backgroundColor: "var(--ink)" }}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "es" ? "en" : "es")}
              className="text-xs font-mono text-muted hover:text-ink transition-colors px-2"
            >
              {lang === "es" ? "EN" : "ES"}
            </button>
            <ThemeToggle />
            {/* ponytail: 3-span hamburger — CSS transforms for X animation, no icon toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden relative w-6 h-6 flex items-center justify-center"
              aria-label="Toggle menu"
            >
              <div className="relative w-5 h-4">
                <span
                  className="absolute inset-x-0 top-0 h-0.5 rounded-full transition-all duration-200"
                  style={{
                    backgroundColor: "var(--ink)",
                    transform: menuOpen ? "rotate(45deg) translate(3px, 3px)" : "none",
                  }}
                />
                <span
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 rounded-full transition-all duration-200"
                  style={{
                    backgroundColor: "var(--ink)",
                    opacity: menuOpen ? 0 : 1,
                  }}
                />
                <span
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full transition-all duration-200"
                  style={{
                    backgroundColor: "var(--ink)",
                    transform: menuOpen ? "rotate(-45deg) translate(3px, -3px)" : "none",
                  }}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex items-center justify-center md:hidden"
            style={{
              backgroundColor: "color-mix(in oklch, var(--bg) 90%, transparent)",
              backdropFilter: "blur(40px)",
            }}
          >
            <ul className="flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : i * 0.05, duration: 0.3 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-2xl font-medium"
                    style={{ color: "var(--ink)" }}
                  >
                    {t(link.key)}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
