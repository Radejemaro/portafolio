import { useState, useEffect } from "react"
import { motion, useReducedMotion } from "motion/react"
import profile from "../data/profile.json"

const phrases = [
  "Backend Developer",
  "Laravel & PHP Specialist",
  "Volleyball Player",
  "Pokémon Master",
  "Tech Enthusiast",
]

function useTypewriter(words: string[], typingSpeed = 80, deletingSpeed = 40, pause = 2000) {
  const [text, setText] = useState("")
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex]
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
  }, [text, wordIndex, isDeleting, words, typingSpeed, deletingSpeed, pause])

  return text
}

function Typewriter() {
  const text = useTypewriter(phrases)
  const reduce = useReducedMotion()

  if (reduce) return <span className="text-pkmn-fire">{phrases[0]}</span>

  return (
    <span>
      {text}
      <span className="animate-pulse text-pkmn-fire">|</span>
    </span>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="hero" className="min-h-[100dvh] flex items-center pt-16">
      <div className="max-w-6xl mx-auto px-4 w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-xs text-pkmn-fire uppercase tracking-[0.2em]">
            {profile.location}
          </span>
          <h1 className="mt-4 text-5xl md:text-7xl font-bold text-ink tracking-tighter leading-none">
            {profile.name.split(" ")[0]}
            <br />
            <span className="text-pkmn-fire">{profile.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-muted font-mono min-h-[2rem]">
            &gt; <Typewriter />
          </p>
          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-pkmn-fire text-white font-medium hover:bg-pkmn-fire/90 transition-all active:scale-[0.98]"
            >
              Ver proyectos
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/10 text-muted hover:text-ink hover:border-white/20 transition-all active:scale-[0.98]"
            >
              Contactar
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hidden md:flex justify-center"
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative w-80 h-80">
            <div className="absolute inset-0 rounded-full border-2 border-pkmn-fire/20 animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border-2 border-pkmn-electric/20 animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-8 rounded-full border-2 border-pkmn-water/20 animate-[spin_25s_linear_infinite]" />
            <div className="absolute inset-12 rounded-full bg-gradient-to-br from-pkmn-fire/10 via-pkmn-electric/10 to-pkmn-water/10 flex items-center justify-center">
              <span className="text-6xl">🏐</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
