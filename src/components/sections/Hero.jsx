import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import Button from '@/components/ui/Button'
import { personal } from '@/data/portfolio'

// Stagger helper
const stagger = (i) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.3 + i * 0.15 } })

export default function Hero() {
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <section id="hero" className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-28 pb-20">

      {/* Tag */}
      <motion.p {...stagger(0)} className="font-mono text-[0.72rem] tracking-[3px] uppercase text-cyan mb-5">
        <span className="text-green mr-1">{'>'}</span> Senior Quality Engineer — 7 Years Experience
      </motion.p>

      {/* Name */}
      <motion.h1 {...stagger(1)} className="font-syne font-extrabold leading-[1] tracking-[-2px] text-[clamp(3.2rem,8vw,7.5rem)] mb-4">
        {personal.shortName}<br />
        <span className="text-cyan text-glow-cyan relative">
          Ahmed
          <span className="absolute bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-cyan to-transparent rounded" />
        </span><br />
        Zeidan
      </motion.h1>

      {/* Typewriter subtitle */}
      <motion.div {...stagger(2)} className="font-syne font-semibold text-[clamp(1.1rem,2.2vw,1.8rem)] text-muted mb-6 h-10">
        <TypeAnimation
          sequence={[
            'QA Automation Engineer', 2000,
            'Frontend Developer',     2000,
            'Test Architect',         2000,
            'Performance Engineer',   2000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
          className="text-text"
        />
        {' · Building Quality at Scale'}
      </motion.div>

      {/* Bio snippet */}
      <motion.p {...stagger(3)} className="max-w-xl text-muted leading-relaxed text-base mb-10">
        Crafting bulletproof test architectures and pixel-perfect interfaces.
        Bridging QA automation and modern frontend engineering across web, mobile, and API layers.
      </motion.p>

      {/* CTAs */}
      <motion.div {...stagger(4)} className="flex gap-4 flex-wrap">
        <Button href="projects" icon="fas fa-terminal" variant="primary">
          View My Work
        </Button>
        <Button href="/src/CV/Bassel-Ahmed(Senior Quality Engineer).pdf" icon="fas fa-download" variant="outline" download>
          Download CV
        </Button>
        <Button
          href={personal.github}
          icon="fab fa-github"
          variant="ghost"
          external
        >
          GitHub
        </Button>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        className="absolute bottom-10 left-6 md:left-16 lg:left-24 flex items-center gap-3 font-mono text-[0.62rem] tracking-[2px] uppercase text-muted"
      >
        <span className="block h-px bg-gradient-to-r from-cyan to-transparent animate-line-grow" />
        Scroll to explore
      </motion.div>

      {/* Stats — right side */}
      <div
        ref={statsRef}
        className="hidden lg:flex flex-col gap-6 absolute right-24 bottom-24"
      >
        {personal.stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 30 }}
            animate={statsInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6 + i * 0.15 }}
            className="text-right"
          >
            <div className="font-syne font-extrabold text-[2.8rem] leading-none text-cyan text-glow-cyan">
              {statsInView ? <CountUp end={s.value} duration={2} delay={0.5 + i * 0.15} suffix={s.suffix} /> : '0'}
            </div>
            <div className="font-mono text-[0.6rem] tracking-[2px] uppercase text-muted mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
