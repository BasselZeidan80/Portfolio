import { clsx } from 'clsx'

// Merge class names (like cn() in shadcn)
export function cn(...args) {
  return clsx(args)
}

// Map color key to Tailwind classes
export const colorMap = {
  cyan:   { pill: 'pill-cyan',   dot: 'bg-cyan shadow-[0_0_12px_#00e5ff]',   text: 'text-cyan',   border: 'border-cyan/30'   },
  purple: { pill: 'pill-purple', dot: 'bg-purple shadow-[0_0_12px_#8b5cf6]', text: 'text-purple', border: 'border-purple/30' },
  green:  { pill: 'pill-green',  dot: 'bg-green shadow-[0_0_12px_#39ff6e]',  text: 'text-green',  border: 'border-green/30'  },
  gold:   { pill: 'pill-gold',   dot: 'bg-gold shadow-[0_0_12px_#fbbf24]',   text: 'text-gold',   border: 'border-gold/30'   },
}
