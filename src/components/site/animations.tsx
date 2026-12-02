import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={{ opacity: 1, y: 0 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: reduced ? 0 : .6, delay: reduced ? 0 : delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}
export function HeroLine({ children, index }: { children: ReactNode; index: number }) {
  const reduced = useReducedMotion();
  return <span className="block overflow-hidden"><motion.span className="block" initial={reduced ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: .75, delay: .08 + index * .1, ease: [.22,1,.36,1] }}>{children}</motion.span></span>;
}
