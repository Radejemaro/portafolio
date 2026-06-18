import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import es from "./es.json"
import en from "./en.json"

type Lang = "es" | "en"
type Translations = Record<string, string>

const translations: Record<Lang, Translations> = { es, en }

type LangContext = {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
}

const Ctx = createContext<LangContext | null>(null)

function getInitialLang(): Lang {
  if (typeof window === "undefined") return "es"
  const stored = localStorage.getItem("lang") as Lang | null
  if (stored === "es" || stored === "en") return stored
  return navigator.language.startsWith("es") ? "es" : "en"
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang)

  useEffect(() => {
    localStorage.setItem("lang", lang)
  }, [lang])

  const t = (key: string) => translations[lang][key] ?? key
  const setLang = (l: Lang) => setLangState(l)

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>
}

export function useLang() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useLang must be inside LangProvider")
  return ctx
}
