import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionHeader from '@/components/ui/SectionHeader'
import { personal } from '@/data/portfolio'

function InfoItem({ label, value }) {
  return (
    <motion.div
      whileHover={{ borderColor: 'rgba(0,229,255,0.3)', backgroundColor: 'rgba(0,229,255,0.04)' }}
      className="p-4 rounded-md border border-border bg-bg3/50 transition-colors"
    >
      <p className="font-mono text-[0.58rem] tracking-[2px] uppercase text-cyan mb-1">{label}</p>
      <p className="text-sm text-text font-medium">{value}</p>
    </motion.div>
  )
}

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section id="about" className="relative z-10 bg-bg2 py-24 px-6 md:px-16 lg:px-24">
      <SectionHeader
        tag="Who I Am"
        title={<>Quality is<br />the <span className="text-cyan">architecture.</span></>}
      />

      <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {personal.bio.map((para, i) => (
            <p
              key={i}
              className="text-muted leading-[1.9] text-base mb-5"
              dangerouslySetInnerHTML={{ __html: para }}
            />
          ))}

          <div className="grid grid-cols-2 gap-4 mt-8">
            <InfoItem label="Location" value={personal.location} />
            <InfoItem label="Email"    value={personal.email} />
            <InfoItem label="Phone"    value={personal.phone} />
            <InfoItem label="Languages" value={personal.languages.join(' · ')} />
          </div>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-sm p-9 bg-bg3 border border-border rounded-xl overflow-hidden"
          >
            {/* Top glow line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan to-transparent" />

            <div className="w-16 h-16 rounded-full bg-cyan/10 border border-cyan/20 flex items-center justify-center text-3xl mb-5">
              🧪
            </div>
            <h3 className="font-syne font-bold text-lg mb-2">QA Philosophy</h3>
            <p className="text-sm text-muted leading-[1.8] mb-6">
              Quality isn't a phase at the end of development — it's woven into every commit,
              every API call, every user interaction. I build test systems that think like
              attackers and perform like engineers.
            </p>

            <div className="flex flex-wrap gap-2">
              {['ISTQB Standards', 'CI/CD Integration', 'Performance Monitoring', 'Mobile + Web + API'].map(b => (
                <motion.span
                  key={b}
                  whileHover={{ scale: 1.05 }}
                  className="font-mono text-[0.6rem] tracking-wide px-3 py-1.5 rounded-full bg-cyan/8 border border-cyan/20 text-cyan/80"
                >
                  {b}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
