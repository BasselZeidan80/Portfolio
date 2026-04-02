import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionHeader from '@/components/ui/SectionHeader'
import { projects } from '@/data/portfolio'
import { colorMap } from '@/utils'

const FILTERS = ['All', 'QA Automation', 'Frontend', 'Investment', 'Banking', 'Communication', 'Storage', 'E2E Testing']

function ProjectCard({ project, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const colors = colorMap[project.color]

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.07 }}
      whileHover={{ y: -6, boxShadow: '0 24px 48px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,229,255,0.1)' }}
      className="group relative bg-bg2 border border-border rounded-xl overflow-hidden transition-all duration-300 cursor-none flex flex-col"
    >
      {/* Featured ribbon */}
      {project.featured && (
        <div className="absolute top-4 right-4 z-10 font-mono text-[0.55rem] tracking-widest uppercase px-2.5 py-1 bg-cyan text-bg rounded font-bold">
          Featured
        </div>
      )}

      <div className="p-7 flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`w-11 h-11 rounded-lg bg-${project.color}/10 border border-${project.color}/20 flex items-center justify-center text-xl`}>
            {project.icon}
          </div>
          <span className={`font-mono text-[0.58rem] tracking-[1.5px] uppercase px-2.5 py-1 rounded-full border
            ${project.color === 'cyan'   ? 'bg-cyan/8 border-cyan/20 text-cyan'     :
              project.color === 'purple' ? 'bg-purple/8 border-purple/20 text-purple' :
              project.color === 'green'  ? 'bg-green/8 border-green/20 text-green'  :
              'bg-gold/8 border-gold/20 text-gold'}`}>
            {project.type}
          </span>
        </div>

        <h3 className="font-syne font-bold text-base mb-2">{project.name}</h3>
        <p className="text-sm text-muted leading-relaxed mb-4">{project.desc}</p>
        <p className="font-mono text-[0.6rem] text-muted/60 tracking-wide">{project.period}</p>
      </div>

      {/* Tech tags */}
      <div className="border-t border-border px-7 py-4 flex flex-wrap gap-2">
        {project.tags.map(tag => (
          <motion.span
            key={tag}
            whileHover={{ scale: 1.06 }}
            className={`pill ${colors.pill} text-[0.58rem]`}
          >
            {tag}
          </motion.span>
        ))}
        {project.github && (
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            className="ml-auto text-muted hover:text-cyan transition-colors text-sm cursor-none"
          >
            <i className="fab fa-github" />
          </motion.a>
        )}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.type === active)

  return (
    <section id="projects" className="relative z-10 py-24 px-6 md:px-16 lg:px-24">
      <SectionHeader
        tag="Featured Work"
        title={<>Products I've<br /><span className="text-cyan">Shipped & Tested.</span></>}
      />

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map(f => (
          <motion.button
            key={f}
            onClick={() => setActive(f)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className={`
              font-mono text-[0.65rem] tracking-wider uppercase px-4 py-2 rounded border transition-all duration-200 cursor-none
              ${active === f
                ? 'bg-cyan text-bg border-cyan font-bold shadow-glow'
                : 'border-border text-muted hover:border-cyan/40 hover:text-cyan/80 bg-white/[0.02]'
              }
            `}
          >
            {f}
          </motion.button>
        ))}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
