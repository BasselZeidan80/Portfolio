import { personal } from '@/data/portfolio'

export default function Footer() {
  return (
    <footer className="relative z-10 text-center py-7 border-t border-border font-mono text-[0.62rem] tracking-[1.5px] uppercase text-muted">
      <span className="text-cyan">{personal.name}</span>
      {' — Senior Quality Engineer · Giza, Egypt · '}
      <span className="text-cyan">{new Date().getFullYear()}</span>
    </footer>
  )
}
