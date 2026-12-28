import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { aiCapabilities, differentiators } from "./content";
import { Reveal } from "./Reveal";
import { Wave } from "./Wave";

import { SectionHeading } from "./SectionHeading";

export { ArchitectureReview as About } from "./ArchitectureReview";

function Statements({ items }: { items: string[][] }) {
  return <div className="statements">{items.map(([title,text],i)=><Reveal key={title} delay={i*.05}><h3>{title}</h3><p>{text}</p></Reveal>)}</div>;
}

const stages = [["database","Business Data"],["ai-brain","AI Engine"],["bot","AI Agent"],["workflow","Intelligent Business Outcome"]];
export function Innovation() {
  return <section className="container block innovation"><div className="innovation-grid">
    <Reveal><SectionHeading eyebrow="Intelligence, engineered" title="Bring Intelligence Into Your Business." description="Build AI systems that understand information, connect with business tools, and automate real workflows."/>
      <dl className="ai-capabilities">{aiCapabilities.map(([title,text])=><div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
    </Reveal>
    <div className="ecosystem"><Image src="/assets/images/ai-ecosystem.png" alt="An AI engine connected to application, cloud and business data systems" width={1672} height={941} sizes="(max-width: 800px) 94vw, 48vw"/></div>
  </div>
    <ol className="pipeline" data-loop aria-label="AI workflow">{stages.map(([icon,label],i)=><li key={icon} style={{animationDelay:i*.9+"s"}}>
      <span className="stage-icon"><Image src={"/assets/icons/"+icon+".svg"} alt="" width={25} height={25}/></span><span>{label}</span>
    </li>)}</ol>
  </section>;
}

export function WhySection() {
  return <section className="container block why"><Reveal><SectionHeading eyebrow="Why COSMIAN" title="A Technology Partner for Your Next Big Move."/></Reveal><Statements items={differentiators}/></section>;
}

export function ContactBanner() {
  return <section id="contact-section" className="container contact-block" data-loop><Reveal className="banner">
    <Wave variant="banner"/><div><h2>Have an Ambitious Idea?</h2><p>Let’s engineer something extraordinary together.</p></div>
    <div className="banner-actions"><a className="btn btn-primary" href="#project">Start a Project <ArrowRight size={17}/></a><a className="text-link" href="#contact">Contact Our Team <ArrowUpRight size={16}/></a></div>
  </Reveal></section>;
}
