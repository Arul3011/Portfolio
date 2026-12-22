import Header from "./components/header"
import Hero from "./components/hero"
import Experience from "./components/experience"
import Portfolio from "./components/porfolio"
import Skills from "./components/skills"
import AboutMe from "./components/about"
import Contact from "./components/contact"
import Footer from "./components/footer"

function App() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <Header />
      <main>
        <Hero />
        <Experience />
        <Portfolio />
        <Skills />
        <AboutMe />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
