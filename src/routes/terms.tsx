import { createFileRoute } from '@tanstack/react-router';
import { LegalPage } from '@/components/site/legal-page';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/terms')({ head: () => pageHead('Terms', 'OS Automation terms of use.'), component: () => <LegalPage kind="terms"/> });
