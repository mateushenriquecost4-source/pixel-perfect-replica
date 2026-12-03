import { createFileRoute, notFound } from '@tanstack/react-router';
import { SolutionPage } from '@/components/site/solution-page';
import { isSolutionSlug, solutions } from '@/content/solutions';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/solutions/$slug')({
  loader: ({ params }) => { if (!isSolutionSlug(params.slug)) throw notFound(); return { slug: params.slug }; },
  head: ({ loaderData }) => loaderData ? pageHead(solutions.en[loaderData.slug].title, solutions.en[loaderData.slug].problem) : { meta: [{ title: 'Solution | OS Automation' }, { name: 'robots', content: 'noindex' }] },
  component: Page,
  errorComponent: () => <div className="site-width section">This page didn’t load.</div>,
  notFoundComponent: () => <div className="site-width section">Solution not found.</div>,
});
function Page() { const { slug } = Route.useLoaderData(); return <SolutionPage slug={slug}/>; }
