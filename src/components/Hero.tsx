import { useState, useEffect } from "react"
import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"
import HeroVisual from "./HeroVisual"

const phrases = [
  "hero.typewriter.1",
  "hero.typewriter.2",
  "hero.typewriter.3",
  "hero.typewriter.4",
  "hero.typewriter.5",
]

function useTypewriter(words: string[], typingSpeed = 80, deletingSpeed = 40, pause = 2000) {
  const { t } = useLang()
  const resolved = words.map((k) => t(k))
  const [text, setText] = useState("")
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = resolved[wordIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pause)
    } else if (isDeleting && text === "") {
      setIsDeleting(false)
      setWordIndex((i) => (i + 1) % words.length)
    } else {
      timeout = setTimeout(
        () => {
          setText(isDeleting ? current.slice(0, -1) : current.slice(0, text.length + 1))
        },
        isDeleting ? deletingSpeed : typingSpeed,
      )
    }

    return () => clearTimeout(timeout)
  }, [text, wordIndex, isDeleting, resolved, typingSpeed, deletingSpeed, pause])

  return text
}

function Typewriter() {
  const { t } = useLang()
  const text = useTypewriter(phrases)
  const reduce = useReducedMotion()

  if (reduce) return <span className="text-pkmn-fire">{t(phrases[0])}</span>

  return (
    <span>
      {text}
      <span className="animate-pulse text-pkmn-fire">|</span>
    </span>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const { t } = useLang()

  return (
    <section id="hero" className="min-h-[100dvh] flex items-center pt-16" style={{ backgroundColor: "var(--bg)" }}>
      <div className="max-w-6xl mx-auto px-4 w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-xs text-pkmn-fire uppercase tracking-[0.2em]">
            {t("hero.ubicacion")}
          </span>
          <h1 className="mt-4 text-5xl md:text-7xl font-bold tracking-tighter leading-none" style={{ color: "var(--ink)" }}>
            Ramon
            <br />
            <span className="text-pkmn-fire">Macias</span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-muted font-mono min-h-[2rem]">
            &gt; <Typewriter />
          </p>
          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-pkmn-fire text-white font-medium hover:bg-pkmn-fire/90 transition-all active:scale-[0.98]"
            >
              {t("hero.cta.proyectos")}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border text-muted hover:text-ink transition-all active:scale-[0.98]"
              style={{ borderColor: "var(--border)" }}
            >
              {t("hero.cta.contacto")}
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hidden md:flex justify-center"
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  )
}
