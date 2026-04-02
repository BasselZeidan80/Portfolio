import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionHeader from '@/components/ui/SectionHeader'
import { skillCategories } from '@/data/portfolio'
import { colorMap } from '@/utils'

function SkillCategory({ category, delay }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })
  const colors = colorMap[category.color]

  const topBar = {
    cyan:   'from-cyan to-transparent',
    purple: 'from-purple to-transparent',
    green:  'from-green to-transparent',
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -4, boxShadow: '0 20px 48px rgba(0,0,0,0.35)' }}
      className="relative p-8 bg-bg2 border border-border rounded-xl overflow-hidden transition-all duration-300"
    >
      {/* Color accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${topBar[category.color]}`} />

      <div className="text-3xl mb-4">{category.icon}</div>
      <h3 className="font-syne font-bold text-lg mb-1">{category.name}</h3>
      <p className="text-xs text-muted leading-relaxed mb-6">{category.desc}</p>

      <div className="flex flex-wrap gap-2">
        {category.skills.map(skill => (
          <motion.span
            key={skill}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className={`pill ${colors.pill} cursor-none`}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 py-24 px-6 md:px-16 lg:px-24">
      <SectionHeader
        tag="Technical Arsenal"
        title={<>Built to test.<br /><span className="text-cyan">Built to build.</span></>}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {skillCategories.map((cat, i) => (
          <SkillCategory key={cat.id} category={cat} delay={i * 0.1} />
        ))}
      </div>
    </section>
  )
}
