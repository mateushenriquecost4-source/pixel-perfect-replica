import { useEffect } from 'react';
import { useLocation } from '@tanstack/react-router';
import { siteConfig } from '@/lib/site-config';
type TrackingWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; plausible?: (event: string, options?: { props: Record<string, string> }) => void };
export function track(event: string, props: Record<string, string> = {}) {
  if (typeof window === 'undefined' || localStorage.getItem('os-analytics') !== 'yes') return;
  const w = window as TrackingWindow;
  w.gtag?.('event', event, props); w.plausible?.(event, { props });
}
export function Analytics({ allowed }: { allowed: boolean }) {
  const location = useLocation();
  useEffect(() => {
    if (!allowed) return;
    const scripts: HTMLScriptElement[] = [];
    const w = window as TrackingWindow;
    if (siteConfig.ga4 && !document.querySelector('[data-os-ga4]')) {
      w.dataLayer = w.dataLayer ?? [];
      w.gtag = function (..._args: unknown[]) { w.dataLayer?.push(arguments); };
      w.gtag('js', new Date()); w.gtag('config', siteConfig.ga4, { send_page_view: false });
      const script = document.createElement('script'); script.async = true; script.src = `https://www.googletagmanager.com/gtag/js?id=${siteConfig.ga4}`; script.dataset['osGa4'] = 'true'; document.head.appendChild(script); scripts.push(script);
    }
    if (siteConfig.plausible && !document.querySelector('[data-os-plausible]')) {
      const script = document.createElement('script'); script.defer = true; script.src = 'https://plausible.io/js/script.js'; script.dataset['domain'] = siteConfig.plausible; script.dataset['osPlausible'] = 'true'; document.head.appendChild(script); scripts.push(script);
    }
    return () => { scripts.forEach(script => script.remove()); if (!allowed) { delete w.gtag; delete w.plausible; } };
  }, [allowed]);
  useEffect(() => { if (allowed) track('page_view', { page_path: `${location.pathname}${location.searchStr}` }); }, [allowed, location.pathname, location.searchStr]);
  return null;
}
