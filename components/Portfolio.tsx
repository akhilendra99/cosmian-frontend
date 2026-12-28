"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronDown, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";
import { projects } from "./content";
import styles from "./Portfolio.module.css";

const imagePath = (image: string) => "/assets/images/" + image;

export function Portfolio() {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects[index];

  function move(direction: number) {
    setIndex(current => (current + direction + projects.length) % projects.length);
  }

  return <section id="portfolio" className={`container block ${styles.portfolio}`} aria-labelledby="work-heading">
    <div className={styles.header}>
      <div>
        <p className="eyebrow">Portfolio</p>
        <h2 id="work-heading">Selected <span>work.</span></h2>
      </div>
      <div className={styles.controls}>
        <span>0{index+1} / 0{projects.length}</span>
        <button type="button" aria-label="Previous project" onClick={()=>move(-1)}><ArrowLeft size={19}/></button>
        <button type="button" aria-label="Next project" onClick={()=>move(1)}><ArrowRight size={19}/></button>
      </div>
    </div>
    <article className={styles.feature} id="featured-project">
      <div className={styles.stage}>
        <button className={styles.preview} type="button" aria-haspopup="dialog"
          aria-label={"Enlarge "+project.title+" preview"} onClick={()=>dialog.current?.showModal()}>
          <Image key={project.image} src={imagePath(project.image)} width={1672} height={941}
            alt={project.title+" dashboard concept"} sizes="(max-width: 900px) 84vw, (max-width: 1536px) 49vw, 750px"/>
          <span><Maximize2 size={17}/></span>
        </button>
      </div>
      <div className={styles.copy} aria-live="polite" aria-atomic="true">
        <div key={project.title}>
          <p className={styles.category}>{project.category}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul className={styles.tags}>{project.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
          {project.features && <details>
            <summary>Project details <ChevronDown size={16}/></summary>
            <ul>{project.features.map(f=><li key={f}>{f}</li>)}</ul>
            <p><strong>Technology</strong><br/>{project.technology}</p>
          </details>}
          <small>Illustrative interface concept</small>
        </div>
      </div>
    </article>
    <div className={styles.rail} role="group" aria-label="Choose a project">
      {projects.map((item,i)=><button key={item.title} type="button" onClick={()=>setIndex(i)}
        aria-pressed={index===i} aria-controls="featured-project" aria-label={item.title}>
        <Image src={imagePath(item.image)} alt="" width={112} height={63} sizes="112px"/>
        <span><small>0{i+1}</small>{item.shortTitle}</span>
      </button>)}
    </div>
    <dialog ref={dialog} className={styles.viewer} aria-labelledby="preview-title"
      onClose={()=>setZoomed(false)} onClick={e=>{if(e.target===dialog.current) dialog.current.close();}}>
      <div className={styles.controls}>
        <h3 id="preview-title">{project.title}</h3>
        <button type="button" aria-label={zoomed ? "Fit preview" : "Zoom in"} onClick={()=>setZoomed(!zoomed)}>
          {zoomed ? <ZoomOut size={19}/> : <ZoomIn size={19}/>}
        </button>
        <button type="button" aria-label="Close preview" onClick={()=>dialog.current?.close()}><X size={19}/></button>
      </div>
      <div key={String(zoomed)} className={styles.viewport} data-zoomed={zoomed} tabIndex={0}>
        <Image src={imagePath(project.image)} alt={"Illustrative interface concept for "+project.title}
          width={1672} height={941} sizes={zoomed ? "1672px" : "94vw"}/>
      </div>
    </dialog>
  </section>;
}
