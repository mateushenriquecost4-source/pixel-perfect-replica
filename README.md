# OS Automation website

Bilingual (EN / PT-BR via `?lang=pt`) institutional site built with TanStack Start, TypeScript, Tailwind CSS v4 and Framer Motion.

- Content: `src/content/en.ts`, `src/content/pt.ts`, `src/content/solutions.ts`
- Contact: validated server function forwards to `CONTACT_WEBHOOK_URL` (n8n-ready, optional bearer `CONTACT_WEBHOOK_TOKEN`)
- Scheduler, WhatsApp and analytics: see `.env.example`; analytics load only after cookie consent.

## Development
```sh
bun install
bun run dev
```
Publish from Lovable.

## Replace before publishing
Final logo, founder note, real case studies and demo videos, scheduler link, WhatsApp number, analytics IDs, legal entity details and reviewed legal texts.
