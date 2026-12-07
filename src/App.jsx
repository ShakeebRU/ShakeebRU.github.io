import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Featured from './components/Featured'
import Stack from './components/Stack'
import Embedded from './components/Embedded'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <Navbar />
      <Hero />
      <Featured />
      <Stack />
      <Embedded />
      <Projects />
      <About />
      <Experience />
      <Skills />
      <Services />
      <Contact />
      <Footer />
    </div>
  )
}
