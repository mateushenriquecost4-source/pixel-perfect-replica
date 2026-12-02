import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { contactSchema } from './contact-schema';
export const sendContact = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const request = getRequest();
    const origin = request.headers.get('origin');
    if (!origin || origin !== new URL(request.url).origin) return { ok: false, reason: 'error' } as const;
    const webhook = process.env['CONTACT_WEBHOOK_URL'];
    if (!webhook) return { ok: false, reason: 'unconfigured' } as const;
    try {
      const url = new URL(webhook);
      if (url.protocol !== 'https:') return { ok: false, reason: 'error' } as const;
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      const token = process.env['CONTACT_WEBHOOK_TOKEN'];
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const response = await fetch(url, { method: 'POST', headers, body: JSON.stringify({ ...data, source: 'os-automation-website', submittedAt: new Date().toISOString() }), signal: AbortSignal.timeout(10000), redirect: 'manual' });
      return response.ok ? { ok: true, reason: 'sent' } as const : { ok: false, reason: 'error' } as const;
    } catch { return { ok: false, reason: 'error' } as const; }
  });
