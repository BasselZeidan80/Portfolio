import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionHeader from '@/components/ui/SectionHeader'
import { certifications } from '@/data/portfolio'

function CertCard({ cert, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4, borderColor: 'rgba(0,229,255,0.3)' }}
      className="flex gap-4 items-start p-6 bg-bg3 border border-border rounded-xl transition-all duration-300 cursor-none"
    >
      <div className="w-10 h-10 flex-shrink-0 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center text-xl">
        {cert.icon}
      </div>
      <div>
        <h3 className="font-syne font-bold text-sm mb-1">{cert.name}</h3>
        <p className="text-cyan text-xs mb-1">{cert.org}</p>
        <p className="font-mono text-[0.6rem] tracking-widest text-muted">{cert.year}</p>
      </div>
    </motion.div>
  )
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative z-10 bg-bg2 py-24 px-6 md:px-16 lg:px-24">
      <SectionHeader
        tag="Credentials"
        title={<>Certified &<br /><span className="text-cyan">Validated.</span></>}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert, i) => (
          <CertCard key={i} cert={cert} index={i} />
        ))}
      </div>
    </section>
  )
}
