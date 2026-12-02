export function pageHead(title: string, description: string, portuguese = false) {
  return { meta: [{ title: `${title} | OS Automation` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | OS Automation` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { property: 'og:locale', content: portuguese ? 'pt_BR' : 'en_US' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
