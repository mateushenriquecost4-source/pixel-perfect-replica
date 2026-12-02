import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from './language';
import { track } from './analytics';
export function ConversationLink({ label, variant = 'quiet', className = '', source = 'section' }: { label?: string; variant?: 'quiet' | 'quietInverse' | 'textual'; className?: string; source?: string }) {
  const { content } = useLanguage();
  return <Button asChild variant={variant} size={variant === 'textual' ? 'default' : 'conversation'} className={className}><Link to="/contact" search={prev => ({ ...prev })} onClick={() => track('cta_click', { source })}>{label ?? content.nav.book}<ArrowRight aria-hidden="true" /></Link></Button>;
}
