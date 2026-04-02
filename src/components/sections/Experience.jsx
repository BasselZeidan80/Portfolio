import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionHeader from '@/components/ui/SectionHeader'
import { experience } from '@/data/portfolio'
import { colorMap } from '@/utils'

function TimelineItem({ job, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })
  const colors = colorMap[job.color]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative pl-10 mb-14 last:mb-0"
    >
      {/* Dot */}
      <motion.div
        animate={{ boxShadow: [`0 0 8px currentColor`, `0 0 20px currentColor`, `0 0 8px currentColor`] }}
        transition={{ duration: 2, repeat: Infinity, delay: index * 0.4 }}
        className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-bg2 ${colors.dot}`}
        style={{ color: job.color === 'cyan' ? '#00e5ff' : job.color === 'purple' ? '#8b5cf6' : job.color === 'green' ? '#39ff6e' : '#fbbf24' }}
      />

      {/* Date */}
      <p className={`font-mono text-[0.65rem] tracking-[2px] uppercase mb-2.5 ${colors.text}`}>
        {job.period}
      </p>

      {/* Card */}
      <motion.div
        whileHover={{ borderColor: 'rgba(0,229,255,0.25)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
        className="p-7 bg-bg3 border border-border rounded-xl transition-all duration-300"
      >
        <h3 className="font-syne font-bold text-lg mb-1">{job.role}</h3>
        <div className={`flex items-center gap-2 text-sm mb-5 ${colors.text}`}>
          {job.company}
          <span className="text-muted text-xs">📍 {job.location}</span>
        </div>

        <ul className="flex flex-col gap-2.5 mb-5">
          {job.points.map((pt, i) => (
            <li key={i} className="text-sm text-muted leading-relaxed pl-4 relative before:content-['▸'] before:absolute before:left-0 before:text-cyan before:text-[0.65rem]">
              {pt}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {job.tags.map(tag => (
            <motion.span
              key={tag}
              whileHover={{ scale: 1.06 }}
              className="font-mono text-[0.58rem] tracking-wide px-2.5 py-1 rounded bg-cyan/5 border border-cyan/12 text-cyan/70"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 bg-bg2 py-24 px-6 md:px-16 lg:px-24">
      <SectionHeader
        tag="Career Journey"
        title={<>5 Years of<br /><span className="text-cyan">Shipping Quality.</span></>}
      />

      {/* Vertical line */}
      <div className="relative">
        <div className="absolute left-[5px] top-0 bottom-0 w-px bg-gradient-to-b from-cyan via-purple to-transparent" />
        {experience.map((job, i) => (
          <TimelineItem key={job.id} job={job} index={i} />
        ))}
      </div>
    </section>
  )
}
