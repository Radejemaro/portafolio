import { useState, useEffect } from "react"
import { motion } from "motion/react"
import { useLang } from "../i18n/useLang"
import HeroVisual from "./HeroVisual"

const phrases = [
  "hero.typewriter.1",
  "hero.typewriter.2",
  "hero.typewriter.3",
  "hero.typewriter.4",
  "hero.typewriter.5",
]

export default function Hero() {
  const { t } = useLang()
  // ponytail: pre-resolve translations once, avoids re-calling t() every 80ms tick
  const resolved = phrases.map((k) => t(k))
  const [displayText, setDisplayText] = useState("")
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  // Typewriter state machine: typing → complete → 2s pause → deleting → empty → next phrase
  // Write speed: 80ms/char, delete speed: 40ms/char
  useEffect(() => {
    if (isPaused) {
      const timeout = setTimeout(() => {
        setIsPaused(false)
        setIsDeleting(true)
      }, 2000)
      return () => clearTimeout(timeout)
    }

    const currentPhrase = resolved[phraseIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charIndex < currentPhrase.length) {
            setDisplayText(currentPhrase.slice(0, charIndex + 1))
            setCharIndex((p) => p + 1)
          } else {
            setIsPaused(true)
          }
        } else {
          if (charIndex > 0) {
            setDisplayText(currentPhrase.slice(0, charIndex - 1))
            setCharIndex((p) => p - 1)
          } else {
            setIsDeleting(false)
            setPhraseIndex((p) => (p + 1) % phrases.length)
            setCharIndex(0)
          }
        }
      },
      isDeleting ? 40 : 80,
    )

    return () => clearTimeout(timeout)
  }, [phraseIndex, charIndex, isDeleting, isPaused, resolved])

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden scroll-mt-20"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--muted)" }}>
              {t("hero.tagline")}
            </span>
            <span className="w-1 h-1 rounded-full" style={{ backgroundColor: "var(--muted)" }} />
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6">
            <span style={{ color: "var(--ink)" }}>Ramon </span>
            <span style={{ color: "var(--fire)" }}>Macias</span>
          </h1>

          <p className="text-xl md:text-2xl h-8 mb-10 font-light" style={{ color: "var(--muted)" }} aria-live="polite">
            {displayText}
            <span className="animate-pulse ml-0.5 font-mono" style={{ color: "var(--fire)" }}>
              |
            </span>
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-full font-medium text-sm text-white"
              style={{ backgroundColor: "var(--fire)" }}
            >
              <span>{t("hero.cta.proyectos")}</span>
              <span
                className="relative inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                →
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 rounded-full font-medium text-sm border transition-all duration-200 hover:bg-ink/5"
              style={{ borderColor: "var(--border)", color: "var(--ink)" }}
            >
              {t("hero.cta.contacto")}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:flex items-center justify-center"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  )
}
