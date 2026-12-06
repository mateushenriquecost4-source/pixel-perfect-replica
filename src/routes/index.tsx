import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/components/site/home';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'OS Automation — The work behind your business, handled' }, { name: 'description', content: 'AI agents and workflows that take care of repetitive work, so your team can focus on what only people can do.' }, { property: 'og:title', content: 'OS Automation — The work behind your business, handled' }, { property: 'og:description', content: 'Quiet AI systems for businesses worldwide.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }], scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@graph': [{ '@type': 'Organization', name: 'OS Automation', description: 'AI agents, workflows and an AI CRM for WhatsApp for businesses worldwide.', areaServed: 'Worldwide' }, ...['AI CRM for WhatsApp', 'Process Automation', 'AI-Powered Websites'].map(name => ({ '@type': 'Service', name, provider: { '@type': 'Organization', name: 'OS Automation' }, areaServed: 'Worldwide' }))] }) }] }),
  component: HomePage,
});
