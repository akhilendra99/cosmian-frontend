"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { industries } from "./content";
import { SectionHeading } from "./SectionHeading";

function IndustryVisual({ index }: { index: number }) {
  const industry = industries[index];
  return <figure className="industry-visual" key={index}>
    {industry.visual ? <Image src={"/assets/images/"+industry.visual} width={1672} height={941} alt={industry.alt ?? ""} sizes="(max-width: 767px) 92vw, 43vw"/> :
      <div className="industry-diagram">{industry.nodes?.map((label,i)=><div key={label}><Image src={"/assets/icons/"+industry.icons?.[i]+".svg"} width={34} height={34} alt=""/><span>{label}</span>{i<2 && <ChevronRight size={15}/>}</div>)}</div>}
    <figcaption><h3>{industry.title}</h3><p>{industry.description}</p></figcaption>
  </figure>;
}

export function Industries() {
  const [index,setIndex] = useState(0);
  return <section id="industries" className="surface"><div className="container block">
    <SectionHeading eyebrow="Industries" title="Engineering for Real-World Challenges." description="We build technology solutions for businesses across industries, adapting our engineering approach to their unique workflows and challenges."/>
    <div className="industry-grid"><div className="industry-list">{industries.map((industry,i)=><div key={industry.title}>
      <button aria-pressed={i===index} onFocus={()=>setIndex(i)} onClick={()=>setIndex(i)} onPointerEnter={e=>{if(e.pointerType==="mouse") setIndex(i);}}><small>0{i+1}</small>{industry.title}<ArrowUpRight size={17}/></button>
      {index===i && <div className="mobile-industry"><IndustryVisual index={i}/></div>}
    </div>)}</div>
    <div className="desktop-industry"><IndustryVisual index={index}/></div></div>
  </div></section>;
}
