import { createFileRoute } from '@tanstack/react-router';
import { SolutionsSection } from '@/components/site/sections';
import { pageHead } from '@/lib/seo';
import { useLanguage } from '@/components/site/language';
export const Route = createFileRoute('/solutions/')({ head: () => pageHead('Solutions', 'AI CRM for WhatsApp, process automation and AI-powered websites.'), component: Solutions });
function Solutions() { const { content: c } = useLanguage(); return <><section className="page-hero"><div className="site-width"><p className="eyebrow">{c.offers.label}</p><h1>{c.offers.title}</h1><p>{c.offers.intro}</p></div></section><SolutionsSection numbered={false}/></>; }
