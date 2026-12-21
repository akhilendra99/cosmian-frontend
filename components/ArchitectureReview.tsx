"use client";

import Image from "next/image";
import { ScanSearch, Workflow, ZoomOut } from "lucide-react";
import { useState } from "react";
import styles from "./ArchitectureReview.module.css";

// The paths follow the connections printed on the monitor in the illustration.
const connections = [
  "M590 374 H617 Q624 374 624 364 V283 Q624 271 636 271 H660",
  "M855 340 H878 Q885 340 885 349 V365 Q885 375 896 375 H916 Q926 375 926 364 V322 Q926 311 938 311 H961",
  "M498 384 H519 M855 405 H878 Q885 405 885 394 V385 Q885 375 896 375 H961",
];

export function ArchitectureReview() {
  const [inspecting, setInspecting] = useState(false);

  return <figure className={styles.review} data-loop data-inspecting={inspecting}>
    <div className={styles.mount}>
      <div className={styles.window} id="architecture-review-image">
        <div className={styles.scene}>
          <Image src="/assets/images/about-engineering-review.webp" width={1440} height={1080}
            sizes="(max-width: 767px) 92vw, (max-width: 1536px) 43vw, 650px"
            alt="Two engineers reviewing the connections between services on an architecture diagram"/>
          <svg className={styles.traces} viewBox="0 0 1448 1086" aria-hidden="true">
            {connections.map(d=><path key={d} d={d} pathLength="100"/>)}
          </svg>
        </div>
        <div className={styles.focus} aria-hidden="true"/>
      </div>
    </div>
    <figcaption className={styles.caption}>
      <span className={styles.symbol} aria-hidden="true"><Workflow size={21} strokeWidth={1.5}/></span>
      <span><small>Illustration</small><strong>Architecture review</strong></span>
    </figcaption>
    <button className={styles.inspect} type="button" aria-controls="architecture-review-image"
      aria-label="Inspect architecture diagram" aria-pressed={inspecting} onClick={()=>setInspecting(!inspecting)}>
      {inspecting ? <ZoomOut size={16}/> : <ScanSearch size={16}/>}
      <span>{inspecting ? "Full scene" : "Inspect diagram"}</span>
    </button>
  </figure>;
}
