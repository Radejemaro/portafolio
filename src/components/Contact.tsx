import { motion, useReducedMotion } from "motion/react"

export default function Contact() {
  const reduce = useReducedMotion()

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <span className="font-mono text-xs text-pkmn-fire uppercase tracking-[0.2em]">
            Contacto
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-ink tracking-tighter">
            Hablemos
          </h2>
          <p className="mt-3 text-muted max-w-lg mx-auto">
            ¿Un proyecto, una colaboración o solo saludar? Estoy abierto a nuevas oportunidades.
          </p>
        </motion.div>

        <motion.form
          action="https://api.web3forms.com/submit"
          method="POST"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md mx-auto space-y-5"
        >
          {/* ponytail: access key visible in source, fine for static portfolio */}
          <input
            type="hidden"
            name="access_key"
            value="TU_ACCESS_KEY_DE_WEB3FORMS"
          />
          <input type="hidden" name="subject" value="Nuevo contacto desde portafolio" />
          <input type="hidden" name="from_name" value="Portafolio Web" />

          <div>
            <label htmlFor="name" className="block text-sm text-muted mb-1.5 font-mono">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Tu nombre"
              className="w-full px-4 py-2.5 rounded-lg bg-surface-elevated border border-white/10 text-ink placeholder:text-muted/50 focus:outline-none focus:border-pkmn-fire transition-colors text-sm"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm text-muted mb-1.5 font-mono">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="tu@email.com"
              className="w-full px-4 py-2.5 rounded-lg bg-surface-elevated border border-white/10 text-ink placeholder:text-muted/50 focus:outline-none focus:border-pkmn-fire transition-colors text-sm"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm text-muted mb-1.5 font-mono">
              Mensaje
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Escribe tu mensaje..."
              className="w-full px-4 py-2.5 rounded-lg bg-surface-elevated border border-white/10 text-ink placeholder:text-muted/50 focus:outline-none focus:border-pkmn-fire transition-colors text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 rounded-lg bg-pkmn-fire text-white font-medium hover:bg-pkmn-fire/90 transition-all active:scale-[0.98]"
          >
            Enviar mensaje
          </button>

          <p className="text-xs text-muted/60 text-center">
            Sin spam. Solo te responderé si tiene sentido.
          </p>
        </motion.form>
      </div>
    </section>
  )
}
