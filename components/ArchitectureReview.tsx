"use client";

import Image from "next/image";
import { ArrowUpRight, Minus, Pause, Play, Plus, ScanSearch, ZoomOut } from "lucide-react";
import { useState } from "react";
import { principles } from "./content";
import styles from "./ArchitectureReview.module.css";

// The paths follow the connections printed on the monitor in the illustration.
const connections = [
  "M590 374 H617 Q624 374 624 364 V283 Q624 271 636 271 H660",
  "M855 340 H878 Q885 340 885 349 V365 Q885 375 896 375 H916 Q926 375 926 364 V322 Q926 311 938 311 H961",
  "M498 384 H519 M855 405 H878 Q885 405 885 394 V385 Q885 375 896 375 H961",
];

export function ArchitectureReview() {
  const [active, setActive] = useState(0);
  const [inspecting, setInspecting] = useState(false);
  const [paused, setPaused] = useState(false);

  return <section id="about" className={`container block ${styles.about}`} aria-labelledby="about-heading">
    <div className={styles.intro}>
      <p className="eyebrow">Who we are</p>
      <h2 id="about-heading">We’re <span>Cosmian.</span></h2>
      <p>Since 2023, our product engineers have worked alongside client teams to build software, AI tools and cloud platforms for the way people work.</p>
    </div>
    <div className={styles.steps}>
      {principles.map(([title, description], i) => (
        <div className={styles.step} key={title}>
          <h3><button type="button" aria-expanded={active === i} aria-controls={`principle-${i}`}
            onClick={() => setActive(active === i ? -1 : i)}>
            <span>0{i+1}</span>{title}
            {active === i ? <Minus size={18}/> : <Plus size={18}/>}
          </button></h3>
          <p id={`principle-${i}`} hidden={active !== i}>{description}</p>
        </div>
      ))}
      <a href="#portfolio" className="text-link">Explore our work <ArrowUpRight size={17}/></a>
    </div>
    <figure className={styles.review} data-loop data-inspecting={inspecting} data-paused={paused}>
      <div className={styles.window} id="architecture-review-image">
        <div className={styles.scene}>
          <Image src="/assets/images/about-engineering-review.webp" width={1440} height={1080}
            sizes="(max-width: 900px) 90vw, (max-width: 1536px) 47vw, 710px"
            alt="Two engineers reviewing the connections between services on an architecture diagram"/>
          <svg className={styles.traces} viewBox="0 0 1448 1086" aria-hidden="true">
            {connections.map(d=><path key={d} d={d} pathLength="100"/>)}
            <g className={styles.chart}>
              {[10, 17, 24, 32].map((height, i) => (
                <rect key={height} x={611 + i * 10} y={610 - height} width="6" height={height} rx="2"/>
              ))}
            </g>
          </svg>
        </div>
        <div className={styles.focus} aria-hidden="true"/>
        {!inspecting && principles.map(([title], i) => (
          <button key={title} className={styles.pin} type="button" aria-label={title}
            aria-controls={`principle-${i}`} aria-pressed={active === i}
            onClick={() => setActive(i)}>0{i+1}</button>
        ))}
      </div>
      <figcaption className={styles.caption}>
        Architecture review · Illustration
      </figcaption>
      <button className={styles.playback} type="button" aria-controls="architecture-review-image"
        aria-label={paused ? "Play image animation" : "Pause image animation"}
        onClick={() => setPaused(!paused)}>
        {paused ? <Play size={16}/> : <Pause size={16}/>}
      </button>
      <button className={styles.inspect} type="button" aria-controls="architecture-review-image"
        aria-label="Inspect architecture diagram" aria-pressed={inspecting} onClick={()=>setInspecting(!inspecting)}>
        {inspecting ? <ZoomOut size={16}/> : <ScanSearch size={16}/>}
        <span>{inspecting ? "Full scene" : "Inspect diagram"}</span>
      </button>
    </figure>
  </section>;
}
