import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '@/components/site/contact-page';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/contact')({ head: () => pageHead('Book a conversation', 'Tell us where your team’s hours go. We’ll tell you what can run on its own.'), component: ContactPage });
