import { useLanguage } from './language';
export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const { content: c } = useLanguage();
  return <><section className="page-hero"><div className="site-width"><p className="eyebrow">OS AUTOMATION</p><h1>{kind === 'privacy' ? c.legal.privacyTitle : c.legal.termsTitle}</h1><p>{c.legal.updated}</p></div></section><div className="site-width"><div className="legal-content"><p className="draft-notice">{c.legal.draft}</p>{c.legal[kind].map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div></div></>;
}
