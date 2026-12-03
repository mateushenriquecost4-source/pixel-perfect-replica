import { createFileRoute } from '@tanstack/react-router';
import { LegalPage } from '@/components/site/legal-page';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/privacy')({ head: () => pageHead('Privacy', 'OS Automation privacy notice.'), component: () => <LegalPage kind="privacy"/> });
