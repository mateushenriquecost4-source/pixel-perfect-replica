import { useLanguage } from './language';
import { SectionHeading, ProcessSection, FounderSection, Invitation } from './sections';
export function StoryPage() {
  const { content: c } = useLanguage();
  return <><section className="page-hero"><div className="site-width"><p className="eyebrow">{c.story.label}</p><h1>{c.story.title}</h1><p>{c.story.intro}</p></div></section><section className="section"><div className="site-width"><p className="story-text">{c.story.text}</p></div></section><section className="section section-soft"><div className="site-width"><SectionHeading label="OS AUTOMATION" title={c.story.beliefsTitle}/><div className="story-beliefs">{c.trust.beliefs.map((belief,i) => <div className="story-belief" key={belief}><span className="eyebrow block mb-5">0{i+1}</span>{belief}</div>)}</div></div></section><ProcessSection/><FounderSection/><Invitation/></>;
}
