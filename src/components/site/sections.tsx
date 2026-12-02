import { Link } from '@tanstack/react-router';
import { ArrowRight, LockKeyhole, Fingerprint, UserRoundCheck, Workflow, Layers, Users } from 'lucide-react';
import { useLanguage } from './language';
import { Reveal } from './animations';
import { ConversationLink } from './cta';
import { Connector, OfferDiagram } from './diagrams';
import { solutions, solutionSlugs } from '@/content/solutions';
export function SectionHeading({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return <Reveal><p className="eyebrow">{label}</p><h2 className="section-title">{title}</h2>{intro && <p className="section-intro">{intro}</p>}</Reveal>;
}
export function ProcessSection() {
  const { content: c } = useLanguage();
  return <section className="section" id="how-it-works"><span className="section-marker" aria-hidden="true"/><div className="site-width"><SectionHeading label={c.process.label} title={c.process.title} intro={c.process.intro}/><div className="process-grid">{c.process.steps.map((step,i) => <Reveal className="process-step" key={step.title} delay={i * .07}><span className="step-number">0{i+1}</span><h3>{step.title}</h3><p>{step.text}</p></Reveal>)}</div><div className="section-end"><span>{c.trust.beliefs[2]}</span><ConversationLink variant="textual" source="process"/></div></div></section>;
}
export function SolutionsSection({ numbered = true }: { numbered?: boolean }) {
  const { locale, content: c } = useLanguage();
  return <section className="section section-soft"><span className="section-marker" aria-hidden="true"/><div className="site-width">{numbered && <SectionHeading label={c.offers.label} title={c.offers.title} intro={c.offers.intro}/>}<div className="offer-grid">{solutionSlugs.map((slug,i) => <Reveal key={slug} delay={i*.07}><Link className="offer-card" to="/solutions/$slug" params={{ slug }} search={prev => ({ ...prev })}><div className="offer-visual"><OfferDiagram index={i}/></div><h3>{solutions[locale][slug].title}</h3><p>{solutions[locale][slug].short}</p><span className="offer-link">{c.offers.explore}<ArrowRight size={16} aria-hidden="true"/></span></Link></Reveal>)}</div><div className="section-end"><span>{c.solution.price}</span><ConversationLink variant="textual" source="solutions"/></div></div></section>;
}
export function TrustSection() {
  const { content: c } = useLanguage(); const icons = [LockKeyhole, Fingerprint, UserRoundCheck];
  return <section className="section section-dark"><div className="site-width"><SectionHeading label={c.trust.label} title={c.trust.title} intro={c.trust.text}/><div className="trust-grid">{c.trust.items.map((item,i) => { const Icon = icons[i] ?? LockKeyhole; return <Reveal className="trust-item" key={item.title} delay={i*.07}><Icon aria-hidden="true"/><h3>{item.title}</h3><p>{item.text}</p></Reveal>; })}</div><div className="manifesto">{c.trust.beliefs.map(b => <span key={b}>{b}</span>)}</div><div className="section-end"><ConversationLink variant="quietInverse" source="trust"/></div></div></section>;
}
export function FounderSection() {
  const { content: c } = useLanguage();
  return <section className="section"><span className="section-marker" aria-hidden="true"/><div className="site-width founder-grid"><div><SectionHeading label={c.founder.label} title={c.founder.title}/><Link to="/story" search={prev => ({ ...prev })} className="mt-8 inline-flex items-center gap-3 text-xs text-primary">{c.founder.link}<ArrowRight size={15} aria-hidden="true"/></Link></div><Reveal className="founder-note"><blockquote>“{c.founder.text}”</blockquote><p className="placeholder">{c.founder.placeholder}</p><p className="founder-sign">— {c.founder.sign}</p></Reveal></div></section>;
}
export function Invitation() {
  const { content: c } = useLanguage();
  return <section className="section-soft invite"><div className="site-width"><SectionHeading label={c.invite.label} title={c.invite.title} intro={c.invite.text}/><div className="invite-actions"><ConversationLink label={c.hero.book} source="final-invitation"/></div><p className="invite-note">{c.invite.note}</p></div></section>;
}
export function TurnSection() {
  const { content: c } = useLanguage();
  return <section className="section"><span className="section-marker" aria-hidden="true"/><div className="site-width"><div className="section-heading-grid"><SectionHeading label={c.turn.label} title={c.turn.title}/><p className="section-intro">{c.turn.text}</p></div><Reveal><div className="system-diagram"><div className="diagram-node"><Layers size={22} strokeWidth={1} aria-hidden="true"/>{c.turn.before}</div><Connector/><div className="diagram-node is-central"><Workflow size={23} strokeWidth={1} aria-hidden="true"/>{c.turn.middle}</div><Connector/><div className="diagram-node"><Users size={22} strokeWidth={1} aria-hidden="true"/>{c.turn.after}</div></div><p className="diagram-caption">{c.turn.note}</p></Reveal><div className="section-end"><span/><ConversationLink variant="textual" source="turn"/></div></div></section>;
}
