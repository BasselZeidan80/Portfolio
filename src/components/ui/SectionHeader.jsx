import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * SectionHeader — consistent heading block for every section.
 * Props:
 *   tag   — small label above title (e.g. "Who I Am")
 *   title — JSX title (can include <span>)
 *   align — 'left' | 'center'
 */
export default function SectionHeader({ tag, title, align = 'left' }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`mb-16 ${align === 'center' ? 'text-center' : ''}`}
    >
      <p className={`
        font-mono text-[0.68rem] tracking-[3px] uppercase text-cyan mb-3
        flex items-center gap-3
        ${align === 'center' ? 'justify-center' : ''}
      `}>
        <span className="block w-7 h-px bg-cyan" />
        {tag}
      </p>
      <h2 className="font-syne font-extrabold text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] tracking-tight">
        {title}
      </h2>
    </motion.div>
  )
}
