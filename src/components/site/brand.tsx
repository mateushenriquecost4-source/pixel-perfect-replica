import { Link } from '@tanstack/react-router';
export function Brand() {
  return <Link to="/" search={prev => ({ ...prev })} className="brand" aria-label="OS Automation — Home"><svg className="brand-mark" viewBox="0 0 42 34" fill="none" aria-hidden="true"><rect x="1.5" y="6" width="17" height="22" rx="8.5" stroke="currentColor" strokeWidth="2.4"/><path d="M39 7H29a6 6 0 0 0 0 12h4a5 5 0 0 1 0 10H22" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square"/></svg><span>OS Automation<span className="text-primary">.</span></span></Link>;
}
