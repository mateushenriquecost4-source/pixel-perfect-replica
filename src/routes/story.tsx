import { createFileRoute } from '@tanstack/react-router';
import { StoryPage } from '@/components/site/story-page';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/story')({ head: () => pageHead('Our story', 'Why OS Automation exists, what we believe, and how we work.'), component: StoryPage });
