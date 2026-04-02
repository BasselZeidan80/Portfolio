import { motion } from 'framer-motion'
import { cn } from '@/utils'

/**
 * Button — variant: 'primary' | 'outline' | 'ghost'
 * Supports any HTML anchor or button props.
 * Fully animated with framer-motion.
 */
export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className,
  icon,
  external,
  ...rest
}) {
  const base = cn(
    'inline-flex items-center gap-2',
    'font-mono text-[0.75rem] tracking-[1.5px] uppercase',
    'px-6 py-3.5 rounded transition-all duration-200',
    'cursor-none select-none',
    className
  )

  const variants = {
    primary: cn(
      base,
      'bg-cyan text-bg font-bold',
      'shadow-[0_0_24px_rgba(0,229,255,0.35)]',
      'hover:bg-white hover:shadow-[0_0_40px_rgba(0,229,255,0.6)]'
    ),
    outline: cn(
      base,
      'border border-border text-text bg-white/[0.02]',
      'hover:border-cyan hover:text-cyan hover:shadow-glow'
    ),
    ghost: cn(
      base,
      'text-muted hover:text-cyan hover:bg-cyan/5'
    ),
  }

  const motionProps = {
    whileHover: { y: -2 },
    whileTap:   { scale: 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 20 },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={variants[variant]}
        {...motionProps}
        {...rest}
      >
        {icon && <i className={`${icon} text-base`} />}
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      onClick={onClick}
      className={variants[variant]}
      {...motionProps}
      {...rest}
    >
      {icon && <i className={`${icon} text-base`} />}
      {children}
    </motion.button>
  )
}
