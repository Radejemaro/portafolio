import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"

export default function Contact() {
  const reduce = useReducedMotion()
  const { t } = useLang()

  return (
    <section id="contact" className="py-24 md:py-32" style={{ backgroundColor: "var(--bg)" }}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <span className="font-mono text-xs text-pkmn-fire uppercase tracking-[0.2em]">
            {t("contact.titulo")}
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tighter" style={{ color: "var(--ink)" }}>
            {t("contact.titulo")}
          </h2>
          <p className="mt-3 text-muted max-w-lg mx-auto">
            {t("contact.desc")}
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
          <input type="hidden" name="access_key" value="TU_ACCESS_KEY_DE_WEB3FORMS" />
          <input type="hidden" name="subject" value="Nuevo contacto desde portafolio" />
          <input type="hidden" name="from_name" value="Portafolio Web" />

          <div>
            <label htmlFor="name" className="block text-sm text-muted mb-1.5 font-mono">
              {t("contact.nombre")}
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder={t("contact.nombre")}
              className="w-full px-4 py-2.5 rounded-lg text-sm transition-colors"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border)",
                color: "var(--ink)",
              }}
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm text-muted mb-1.5 font-mono">
              {t("contact.email")}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder={t("contact.email")}
              className="w-full px-4 py-2.5 rounded-lg text-sm transition-colors"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border)",
                color: "var(--ink)",
              }}
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm text-muted mb-1.5 font-mono">
              {t("contact.mensaje")}
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder={t("contact.mensaje")}
              className="w-full px-4 py-2.5 rounded-lg text-sm transition-colors resize-none"
              style={{
                backgroundColor: "var(--surface-elevated)",
                borderColor: "var(--border)",
                color: "var(--ink)",
              }}
            />
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 rounded-lg bg-pkmn-fire text-white font-medium hover:bg-pkmn-fire/90 transition-all active:scale-[0.98]"
          >
            {t("contact.enviar")}
          </button>

          <p className="text-xs text-muted/60 text-center">
            {t("contact.spam")}
          </p>
        </motion.form>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center gap-4 mt-8"
        >
          <a
            href="/cv/cv-es.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-mono text-muted hover:text-ink transition-all active:scale-[0.98]"
            style={{ borderColor: "var(--border)" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {t("contact.cv.es")}
          </a>
          <a
            href="/cv/cv-en.pdf"
            download
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-mono text-muted hover:text-ink transition-all active:scale-[0.98]"
            style={{ borderColor: "var(--border)" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {t("contact.cv.en")}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
