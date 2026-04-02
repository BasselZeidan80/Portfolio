import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import SectionHeader from '@/components/ui/SectionHeader'
import { personal } from '@/data/portfolio'

const links = [
  { icon: 'fas fa-envelope',   label: personal.email,        href: `mailto:${personal.email}` },
  { icon: 'fab fa-github',     label: 'BasselZeidan80',      href: personal.github,    external: true },
  { icon: 'fab fa-linkedin',   label: 'bassel-zeidan80',     href: personal.linkedin,  external: true },
  { icon: 'fas fa-phone',      label: personal.phone,        href: `tel:${personal.phone.replace(/\s/g,'')}` },
]

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section id="contact" className="relative z-10 py-24 px-6 md:px-16 lg:px-24 text-center">
      <SectionHeader
        tag="Get In Touch"
        title={<>Let's build<br /><span className="text-cyan">something solid.</span></>}
        align="center"
      />

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-muted text-base max-w-md mx-auto leading-relaxed mb-14"
      >
        Open to new opportunities, collaborations, and conversations about QA automation,
        testing architecture, or frontend engineering.
      </motion.p>

      <div ref={ref} className="flex flex-wrap justify-center gap-4">
        {links.map((link, i) => (
          <motion.a
            key={i}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4, borderColor: 'rgba(0,229,255,0.5)', color: '#00e5ff', boxShadow: '0 0 20px rgba(0,229,255,0.2)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-6 py-3.5 border border-border rounded-lg text-text font-mono text-[0.72rem] tracking-wide bg-white/[0.02] transition-all duration-200 cursor-none"
          >
            <i className={`${link.icon} text-base text-cyan`} />
            {link.label}
          </motion.a>
        ))}
      </div>
    </section>
  )
}
