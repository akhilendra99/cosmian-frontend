"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { marqueeItems } from "./content";

export function Marquee() {
  const [paused,setPaused] = useState(false);
  return <section id="engineering" className="marquee" data-paused={paused || undefined} aria-labelledby="marquee-heading" data-loop>
    <div className="container marquee-title"><h2 id="marquee-heading" className="eyebrow">Engineering Across Technologies.</h2><button onClick={()=>setPaused(!paused)} aria-label={paused ? "Resume services marquee" : "Pause services marquee"}>{paused ? <Play size={13}/> : <Pause size={13}/>}</button></div>
    <div className="marquee-window"><div className="marquee-track">
      {[0,1,2,3].map(i=><ul key={i} aria-hidden={i ? true : undefined}>{marqueeItems.map(item=><li key={item}>{item}</li>)}</ul>)}
    </div></div>
  </section>;
}
