// Modal process viewer: opens overlay with step cards. No layout shift vs inline expand.
import { useState, useEffect, useCallback, useRef } from "react"
import { useReducedMotion } from "motion/react"
import { useLang } from "../i18n/useLang"

export type Step = {
  step: string
  detail: string
  tags?: string[]
}

type ProcessFlowProps = {
  process: Step[]
}

const stepColors = ["var(--fire)", "var(--electric)", "var(--water)", "var(--grass)"]

// ponytail: maps known step names to i18n keys; unknown steps pass through as-is
function stepLabel(s: Step, t: (k: string) => string) {
  return s.step === "Problema" || s.step === "Problem"
    ? t("projects.problema")
    : s.step === "Enfoque" || s.step === "Approach"
      ? t("projects.enfoque")
      : s.step === "Solución" || s.step === "Solution"
        ? t("projects.solucion")
        : s.step === "Tecnologías" || s.step === "Technologies"
          ? t("projects.tecnologias")
          : s.step
}

export default function ProcessFlow({ process }: ProcessFlowProps) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(0)
  const { t } = useLang()
  const reduce = useReducedMotion()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // Lock body scroll while modal is open, restore on close/unmount
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  // Focus trap: cycle Tab within modal, restore focus on close
  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    if (!panel) return
    const prev = document.activeElement as HTMLElement | null

    const focusable = panel.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )
    if (focusable.length > 0) focusable[0].focus()

    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    panel.addEventListener("keydown", trap)
    return () => {
      panel.removeEventListener("keydown", trap)
      prev?.focus()
    }
  }, [open])

  // Close modal on Escape
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    },
    [],
  )

  useEffect(() => {
    if (open) window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [open, handleKey])

  if (process.length === 0) return null

  return (
    <>
      <style>{`@keyframes modal-in { from { transform: scale(0.96); opacity: 0; } to { transform: scale(1); opacity: 1; } } @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }`}</style>
      <div className="mt-3">
        <button
          ref={triggerRef}
          onClick={() => {
            setSelected(0)
            setOpen(true)
          }}
          className="inline-flex items-center gap-1.5 text-xs font-mono transition-colors hover:text-[var(--fire)]"
          style={{ color: "var(--muted)" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 22 7 22 17 12 22 2 17 2 7" />
            <line x1="12" y1="2" x2="12" y2="22" />
          </svg>
          {t("projects.detalle")}
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          style={{
            backgroundColor: reduce ? "color-mix(in oklch, var(--bg) 85%, transparent)" : "color-mix(in oklch, var(--bg) 80%, transparent)",
            // ponytail: backdrop-filter + scale/opacity animation, no motion lib needed for this
            backdropFilter: reduce ? "none" : "blur(8px)",
            animation: reduce ? "none" : "fade-in 150ms ease-out forwards",
          }}
          onClick={() => setOpen(false)}
        >
          <div
            ref={panelRef}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 md:p-8"
            style={{
              backgroundColor: "var(--elevated)",
              borderColor: "var(--border)",
              transform: reduce ? "none" : "scale(0.96)",
              opacity: reduce ? 1 : 0,
              animation: reduce ? "none" : "modal-in 200ms ease-out forwards",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center text-sm transition-colors hover:bg-[var(--border)]"
              style={{ color: "var(--muted)" }}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="flex gap-2 md:gap-3 overflow-x-auto pb-2 -mx-2 px-2 snap-x snap-mandatory scroll-smooth">
              {process.map((s, i) => {
                const active = i === selected
                return (
                  <button
                    key={i}
                    onClick={() => setSelected(i)}
                    className="snap-start shrink-0 w-32 md:w-36 p-3 rounded-xl border text-left transition-all duration-200"
                    style={{
                      borderColor: active ? stepColors[i] : "var(--border)",
                      backgroundColor: active
                        ? `color-mix(in oklch, ${stepColors[i]} 10%, transparent)`
                        : "transparent",
                    }}
                  >
                    <span
                      className="inline-block w-2 h-2 rounded-full mb-2"
                      style={{ backgroundColor: stepColors[i] }}
                    />
                    <p className="text-xs font-mono leading-tight" style={{ color: active ? stepColors[i] : "var(--ink)" }}>
                      {stepLabel(s, t)}
                    </p>
                  </button>
                )
              })}
            </div>

            <div className="mt-5 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
              {process[selected]?.detail && (
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {t(process[selected].detail)}
                </p>
              )}
              {process[selected]?.tags && process[selected].tags!.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {process[selected].tags!.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 rounded font-mono"
                      style={{ backgroundColor: stepColors[selected] + "15", color: stepColors[selected] }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
