import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Featured from './components/Featured'
import Proofs from './components/Proofs'
import Skills from './components/Skills'
import Projects from './components/Projects'
import ContentFeed from './components/ContentFeed'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-paper font-body text-ink">
      <Navbar />
      <main>
        <Hero />
        <hr className="section-divider" />
        <About />
        <hr className="section-divider" />
        <Featured />
        <hr className="section-divider" />
        <Proofs />
        <hr className="section-divider" />
        <Skills />
        <hr className="section-divider" />
        <Projects />
        <hr className="section-divider" />
        <ContentFeed />
        <hr className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
