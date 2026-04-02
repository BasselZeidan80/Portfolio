import ParticleCanvas from '@/components/ui/ParticleCanvas'
import CustomCursor   from '@/components/ui/CustomCursor'
import Navbar         from '@/components/layout/Navbar'
import Footer         from '@/components/layout/Footer'
import Hero           from '@/components/sections/Hero'
import About          from '@/components/sections/About'
import Skills         from '@/components/sections/Skills'
import Experience     from '@/components/sections/Experience'
import Projects       from '@/components/sections/Projects'
import Certifications from '@/components/sections/Certifications'
import Contact        from '@/components/sections/Contact'

/**
 * App — root component.
 * Add / remove sections here to control what renders.
 * Sections pull all their data from src/data/portfolio.js
 */
export default function App() {
  return (
    <>
      {/* Decorative scanline overlay */}
      <div className="scanline" aria-hidden="true" />

      {/* Animated particle network */}
      <ParticleCanvas />

      {/* Custom cursor (hidden on touch devices via CSS body cursor:none) */}
      <CustomCursor />

      {/* Navigation */}
      <Navbar />

      {/* Page sections — reorder freely */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
