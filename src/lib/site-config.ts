function httpsUrl(value: unknown): string | undefined {
  if (typeof value !== 'string' || !value) return undefined;
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : undefined; } catch { return undefined; }
}
export const siteConfig = {
  scheduler: httpsUrl(import.meta.env['VITE_SCHEDULER_URL']),
  whatsapp: typeof import.meta.env['VITE_WHATSAPP_NUMBER'] === 'string' && /^\d{8,15}$/.test(import.meta.env['VITE_WHATSAPP_NUMBER']) ? `https://wa.me/${import.meta.env['VITE_WHATSAPP_NUMBER']}` : undefined,
  ga4: typeof import.meta.env['VITE_GA4_ID'] === 'string' && /^G-[A-Z0-9]+$/.test(import.meta.env['VITE_GA4_ID']) ? import.meta.env['VITE_GA4_ID'] : undefined,
  plausible: typeof import.meta.env['VITE_PLAUSIBLE_DOMAIN'] === 'string' && /^[a-zA-Z0-9.-]+$/.test(import.meta.env['VITE_PLAUSIBLE_DOMAIN']) ? import.meta.env['VITE_PLAUSIBLE_DOMAIN'] : undefined,
};
