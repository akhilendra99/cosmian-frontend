import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { projects } from "./content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Portfolio() {
  return <section id="portfolio" className="container block portfolio">
    <SectionHeading eyebrow="Selected work" title="Selected Work. Real Engineering." description="A look at digital products, platforms, and experiences built to solve real-world challenges."/>
    <div className="project-list">{projects.map(project=><article key={project.title} className="project">
      <Reveal className="project-media"><figure><Image src={"/assets/images/"+project.image} alt={"Illustrative interface concept for "+project.title} width={1672} height={941} sizes="(max-width: 767px) 92vw, 51vw"/><figcaption>Illustrative interface concept</figcaption></figure></Reveal>
      <Reveal className="project-copy"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p>
        {project.features && <details><summary>Project details <ChevronDown size={16}/></summary><ul>{project.features.map(f=><li key={f}>{f}</li>)}</ul><p><strong>Technology</strong><br/>{project.technology}</p></details>}
      </Reveal>
    </article>)}</div>
  </section>;
}
