import { useRef } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowDown, ArrowRight, Globe2 } from 'lucide-react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { useLanguage } from './language';
import { HeroLine, Reveal } from './animations';
import { ConversationLink } from './cta';
import { HeroThread } from './diagrams';
import { SectionHeading, TurnSection, ProcessSection, SolutionsSection, TrustSection, FounderSection, Invitation } from './sections';
import { Button } from '@/components/ui/button';
export function HomePage() {
  const { content: c } = useLanguage();
  const body = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: body, offset: ['start end', 'end end'] });
  return <><section className="hero"><HeroThread/><div className="site-width hero-content"><p className="eyebrow"><span className="eyebrow-dot"/>{c.hero.eyebrow}</p><h1>{c.hero.lines.map((line,i) => <HeroLine key={line} index={i}><span className={i === 2 ? 'last-line' : ''}>{line}</span></HeroLine>)}</h1><p className="hero-description">{c.hero.description}</p><div className="hero-actions"><ConversationLink className="hero-cta" label={c.hero.book} source="hero"/><Button asChild variant="textual" className="text-xs"><Link to="/" hash="how-it-works" search={prev => ({ ...prev })}>{c.hero.see}<ArrowRight size={15} aria-hidden="true"/></Link></Button></div><p className="hero-note">{c.hero.note}</p></div></section><div className="site-width hero-bottom"><span><Globe2 size={13} strokeWidth={1.4} aria-hidden="true"/>{c.hero.global}</span><span>{c.hero.scroll}<ArrowDown size={13} aria-hidden="true"/></span></div><div className="story-body" ref={body}><div className="story-thread" aria-hidden="true"><svg viewBox="0 0 16 1000" preserveAspectRatio="none"><path className="thread-base" d="M8 0V1000"/><motion.path className="thread-progress" d="M8 0V1000" style={{ pathLength: reduced ? 1 : scrollYProgress }}/></svg></div><section className="section section-soft"><span className="section-marker" aria-hidden="true"/><div className="site-width"><div className="section-heading-grid"><SectionHeading label={c.tax.label} title={c.tax.title}/><p className="section-intro">{c.tax.intro}</p></div><div className="tax-grid">{c.tax.items.map((item,i) => <Reveal className="tax-item" key={item.title} delay={i*.07}><span className="item-number">0{i+1}</span><h3>{item.title}</h3><p>{item.text}</p></Reveal>)}</div><div className="section-end"><span>{c.tax.end}</span><ConversationLink variant="textual" source="invisible-tax"/></div></div></section><TurnSection/><ProcessSection/><SolutionsSection/><TrustSection/><FounderSection/><Invitation/></div></>;
}
