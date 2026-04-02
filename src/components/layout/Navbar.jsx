import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-scroll'
import { personal, navLinks } from '@/data/portfolio'

/**
 * Navbar — sticky top nav with scroll-shrink, active link highlighting,
 * and a mobile hamburger menu.
 */
export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`
          fixed top-0 left-0 right-0 z-50
          flex items-center justify-between
          transition-all duration-300
          ${scrolled
            ? 'px-6 md:px-16 py-3 bg-bg/90 backdrop-blur-md border-b border-border'
            : 'px-6 md:px-16 py-5 bg-transparent'
          }
        `}
      >
        {/* Logo */}
        <span className="font-mono text-sm font-bold text-cyan tracking-widest">
          {personal.initials}<span className="text-text">.</span>
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-9 list-none">
          {navLinks.map(link => (
            <li key={link.href}>
              <Link
                to={link.href}
                spy smooth duration={600} offset={-70}
                onSetActive={() => setActiveSection(link.href)}
                className={`
                  font-mono text-[0.68rem] tracking-[1.5px] uppercase cursor-none
                  transition-all duration-200 relative
                  ${activeSection === link.href ? 'text-cyan text-glow-cyan' : 'text-muted hover:text-cyan'}
                `}
              >
                {link.label}
                {activeSection === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-cyan"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-muted hover:text-cyan transition-colors cursor-none"
          onClick={() => setMobileOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <i className={`fas ${mobileOpen ? 'fa-times' : 'fa-bars'} text-lg`} />
        </button>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 w-64 z-50 bg-bg2 border-l border-border flex flex-col pt-24 px-8 gap-6"
          >
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                spy smooth duration={600} offset={-70}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-sm tracking-widest uppercase text-muted hover:text-cyan transition-colors cursor-none"
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
