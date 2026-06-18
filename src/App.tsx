import { LangProvider } from "./i18n/useLang"
import Navbar from "./components/Navbar"
import Breadcrumbs from "./components/Breadcrumbs"
import Hero from "./components/Hero"
import About from "./components/About"
import Services from "./components/Services"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  return (
    <LangProvider>
      <Navbar />
      <Breadcrumbs />
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  )
}

export default App
