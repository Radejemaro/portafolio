import { useState, type FormEvent } from "react"
import { motion, useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"

const projectTypes = ["contact.tipo.dev", "contact.tipo.api", "contact.tipo.qa", "contact.tipo.consulta"]

export default function Contact() {
  // Multi-step wizard: 1=name+email, 2=project type, 3=message+submit
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const reduce = useReducedMotion()
  const { t } = useLang()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    const form = e.currentTarget as HTMLFormElement
    const data = new FormData(form)
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data })
      const json = await res.json()
      setStatus(json.success ? "success" : "error")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32" style={{ backgroundColor: "var(--surface)" }}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter" style={{ color: "var(--ink)" }}>
            {t("contact.titulo")}
          </h2>
          <p className="mt-2" style={{ color: "var(--muted)" }}>
            {t("contact.desc")}
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md mx-auto mt-10"
        >
          {/* ponytail: Web3Forms free tier — env key via VITE_, honeypot field for bot detection */}
          <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_KEY || "TU_ACCESS_KEY_DE_WEB3FORMS"} />
          <input type="hidden" name="subject" value="Nuevo contacto desde portafolio" />
          <input type="hidden" name="from_name" value="Portafolio Web" />
          {/* Honeypot: hidden checkbox that bots fill but humans don't */}
          <input type="checkbox" name="bot-field" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

          {/* Step indicators: filled circle if visited, connecting line turns fire after completion */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full transition-colors duration-300"
                  style={{
                    backgroundColor: step >= s ? "var(--fire)" : "var(--border)",
                  }}
                />
                {s < 3 && (
                  <div
                    className="w-6 h-px transition-colors duration-300"
                    style={{ backgroundColor: step > s ? "var(--fire)" : "var(--border)" }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Success state: hide steps, show confirmation */}
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-8"
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "color-mix(in oklch, var(--grass) 20%, transparent)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--grass)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p className="text-base font-medium" style={{ color: "var(--ink)" }}>{t("contact.exito")}</p>
              <button type="button" onClick={() => { setStep(1); setStatus("idle") }} className="btn-secondary mt-6 text-sm">
                {t("contact.nuevo")}
              </button>
            </motion.div>
          ) : (
            <>
              {step === 1 && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder={t("contact.nombre")}
                    className="w-full px-4 py-3 rounded-xl text-sm border transition-colors"
                    style={{
                      backgroundColor: "var(--elevated)",
                      borderColor: "var(--border)",
                      color: "var(--ink)",
                    }}
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder={t("contact.email")}
                    className="w-full px-4 py-3 rounded-xl text-sm border transition-colors"
                    style={{
                      backgroundColor: "var(--elevated)",
                      borderColor: "var(--border)",
                      color: "var(--ink)",
                    }}
                  />
                  <button type="button" onClick={() => setStep(2)} className="btn-primary w-full justify-center">
                    {t("contact.siguiente")} →
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-3"
                >
                  {projectTypes.map((pt) => (
                    <label
                      key={pt}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-all"
                      style={{
                        backgroundColor: "var(--elevated)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <input type="radio" name="project_type" value={pt} className="accent-[var(--fire)]" />
                      <span className="text-sm" style={{ color: "var(--ink)" }}>{t(pt)}</span>
                    </label>
                  ))}
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={() => setStep(1)} className="btn-secondary">
                      ← Back
                    </button>
                    <button type="button" onClick={() => setStep(3)} className="btn-primary flex-1 justify-center">
                      {t("contact.siguiente")} →
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder={t("contact.mensaje")}
                    className="w-full px-4 py-3 rounded-xl text-sm border transition-colors resize-none"
                    style={{
                      backgroundColor: "var(--elevated)",
                      borderColor: "var(--border)",
                      color: "var(--ink)",
                    }}
                  />
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep(2)} className="btn-secondary" disabled={status === "loading"}>
                      ← Back
                    </button>
                    <button type="submit" className="btn-primary flex-1 justify-center" disabled={status === "loading"}>
                      {status === "loading" ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M21 12a9 9 0 11-6.219-8.56" />
                          </svg>
                          {t("contact.enviando")}
                        </span>
                      ) : (
                        t("contact.enviar")
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
                    {t("contact.spam")}
                  </p>

                  {status === "error" && (
                    <p className="text-xs text-center" style={{ color: "var(--fire)" }}>
                      {t("contact.error")}
                    </p>
                  )}
                </motion.div>
              )}
            </>
          )}
        </motion.form>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center gap-4 mt-10"
        >
          <a href="/cv/cv-es.pdf" download className="btn-secondary text-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {t("contact.cv.es")}
          </a>
          <a href="/cv/cv-en.pdf" download className="btn-secondary text-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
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
