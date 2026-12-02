import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from '@tanstack/react-router';
import { AnimatePresence, motion, useScroll, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Brand } from './brand';
import { useLanguage } from './language';
import { ConversationLink } from './cta';
import { Analytics } from './analytics';
import { Button } from '@/components/ui/button';
export function SiteShell({ children }: { children: ReactNode }) {
  const { locale, content: c } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [cookieOpen, setCookieOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update(); window.addEventListener('scroll', update, { passive: true });
    const choice = localStorage.getItem('os-analytics'); setAnalytics(choice === 'yes');
    const timer = window.setTimeout(() => setCookieOpen(!choice), 2200);
    return () => { window.removeEventListener('scroll', update); window.clearTimeout(timer); };
  }, []);
  useEffect(() => { setMenu(false); }, [location.pathname]);
  function chooseCookies(allow: boolean) {
    localStorage.setItem('os-analytics', allow ? 'yes' : 'no');
    setAnalytics(allow); setCookieOpen(false);
    if (!allow) {
      const w = window as Window & { gtag?: (...args: unknown[]) => void };
      w.gtag?.('consent', 'update', { analytics_storage: 'denied' });
      document.querySelectorAll('[data-os-ga4], [data-os-plausible]').forEach(el => el.remove());
    }
  }
  const nav = <><Link className="nav-link" to="/solutions" search={prev => ({ ...prev })}>{c.nav.solutions}</Link><Link className="nav-link" to="/" hash="how-it-works" search={prev => ({ ...prev })}>{c.nav.approach}</Link><Link className="nav-link" to="/story" search={prev => ({ ...prev })}>{c.nav.story}</Link></>;
  return <>
    <a className="skip-link" href="#main">{locale === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}</a>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-width header-inner"><Brand /><nav className="desktop-nav" aria-label={locale === 'pt' ? 'Navegação principal' : 'Main navigation'}>{nav}</nav><div className="header-actions"><div className="language-switch" aria-label={locale === 'pt' ? 'Idioma' : 'Language'}><Button variant="ghost" className="language-button" aria-pressed={locale === 'en'} aria-label="English" onClick={() => navigate({ to: '.', search: prev => ({ ...prev, lang: 'en' }) })}>EN</Button><span>/</span><Button variant="ghost" className="language-button" aria-pressed={locale === 'pt'} aria-label="Português do Brasil" onClick={() => navigate({ to: '.', search: prev => ({ ...prev, lang: 'pt' }) })}>PT</Button></div><ConversationLink className="header-book" source="header" /><Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={menu ? (locale === 'pt' ? 'Fechar menu' : 'Close menu') : (locale === 'pt' ? 'Abrir menu' : 'Open menu')} aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</Button></div></div>
      <AnimatePresence>{menu && <motion.nav id="mobile-navigation" className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: reduced ? 0 : .25 }} aria-label={locale === 'pt' ? 'Navegação móvel' : 'Mobile navigation'} onClick={() => setMenu(false)}>{nav}<Link className="nav-link" to="/contact" search={prev => ({ ...prev })}>{c.nav.contact}</Link></motion.nav>}</AnimatePresence>
      {!reduced && <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} />}
    </header>
    <main id="main"><AnimatePresence mode="wait" initial={false}><motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .2 }}>{children}</motion.div></AnimatePresence></main>
    <footer className="site-footer"><div className="site-width"><div className="footer-top"><div><Brand /><p className="footer-tagline">{c.footer.tagline}<br />{c.footer.global}</p></div><nav className="footer-links" aria-label="Footer"><Link to="/solutions" search={prev => ({ ...prev })}>{c.nav.solutions}</Link><Link to="/story" search={prev => ({ ...prev })}>{c.nav.story}</Link><Link to="/contact" search={prev => ({ ...prev })}>{c.nav.contact}</Link></nav></div><div className="footer-bottom"><span>© 2026 OS Automation. {c.footer.rights}</span><div className="footer-legal"><Link to="/privacy" search={prev => ({ ...prev })}>{c.footer.privacy}</Link><Link to="/terms" search={prev => ({ ...prev })}>{c.footer.terms}</Link><Button variant="textual" className="cookie-link" onClick={() => setCookieOpen(true)}>{c.footer.cookies}</Button></div></div></div></footer>
    <div className="mobile-book"><ConversationLink source="mobile-fixed" /></div>
    <AnimatePresence>{cookieOpen && <motion.aside className="cookie-banner" aria-label={c.cookies.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: reduced ? 0 : .4 }}><h2>{c.cookies.title}</h2><p>{c.cookies.text}</p><div className="cookie-actions"><Button variant="quiet" size="sm" onClick={() => chooseCookies(true)}>{c.cookies.accept}</Button><Button variant="outline" size="sm" onClick={() => chooseCookies(false)}>{c.cookies.reject}</Button></div></motion.aside>}</AnimatePresence><Analytics allowed={analytics} />
  </>;
}
