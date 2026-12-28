"use client";

import layout from "./ArchitectureReview.module.css";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BrainCircuit, Check, ChevronDown, Cloud, Layers, Minus, Pause, Play, Plus, ScanSearch, Smartphone, ZoomOut } from "lucide-react";
import { services, type Service } from "./content";
import { serviceWorkflows } from "./serviceWorkflows";
import { ServiceVisual } from "./ServiceVisual";
import styles from "./ServiceShowcase.module.css";

const icons: Record<string, typeof Cloud> = {
  "ai-solutions": BrainCircuit,
  "product-engineering": Layers,
  "web-mobile": Smartphone,
  "cloud-devops": Cloud,
};

interface DetailProps {
  service: Service;
  paused: boolean;
  toggleMotion: () => void;
  changeService: (direction: number) => void;
}

function Detail({ service, paused, toggleMotion, changeService }: DetailProps) {
  const [step, setStep] = useState(0);
  const [inspecting, setInspecting] = useState(false);
  const [previousId, setPreviousId] = useState(service.id);
  if (previousId !== service.id) {
    setPreviousId(service.id);
    setStep(0);
    setInspecting(false);
  }
  const workflow = serviceWorkflows[service.id];
  const caption = service.id+"-caption";
  const [x, y] = workflow[step].focus;

  return <figure className={styles.detail} aria-label={service.title+" workflow"}>
      <div className={styles.stage}>
        <strong className={styles.title} aria-live="polite">{service.title}</strong>
        <div className={styles.orbit} aria-hidden="true"/>
        <div className={styles.canvas} key={service.id}>
          <div className={styles.zoom} data-inspecting={inspecting}
            style={{transformOrigin:x+"% "+y+"%"}}>
            <ServiceVisual id={service.id} focus={workflow[step].focus}/>
          </div>
          {!inspecting && workflow.map(({label,pin},i) => (
            <button key={label} className={styles.pin} type="button"
              style={{left:pin[0]+"%",top:pin[1]+"%"}}
              aria-label={"0"+(i+1)+" "+label} aria-pressed={step===i}
              aria-controls={caption} onClick={()=>setStep(i)}>0{i+1}</button>
          ))}
        </div>
        <button type="button" className={styles.motionButton} aria-label={paused ? "Resume diagram animation" : "Pause diagram animation"} onClick={toggleMotion}>
          {paused ? <Play size={16}/> : <Pause size={16}/>}
        </button>
        <div className={styles.arrows}>
          <button type="button" aria-label="Previous service" onClick={()=>changeService(-1)}><ArrowLeft size={18}/></button>
          <button type="button" aria-label="Next service" onClick={()=>changeService(1)}><ArrowRight size={18}/></button>
        </div>
        <button type="button" className={styles.inspect} aria-pressed={inspecting}
          aria-label="Inspect workflow step" onClick={()=>setInspecting(!inspecting)}>
          {inspecting ? <ZoomOut size={16}/> : <ScanSearch size={16}/>}
          {inspecting ? "Full diagram" : "Inspect step"}
        </button>
      </div>
      <figcaption className={styles.workflow}>
        <div role="group" aria-label={service.title+" steps"}>
          {workflow.map(({label}, i) => (
            <button key={label} type="button" aria-pressed={step===i}
              aria-controls={caption} onClick={()=>setStep(i)}>
              <span>0{i+1}</span> {label}
            </button>
          ))}
        </div>
        <p id={caption} aria-live="polite">{workflow[step].description}</p>
      </figcaption>
    </figure>;
}

export function ServiceShowcase() {
  const [selected,setSelected] = useState(0);
  const [expanded,setExpanded] = useState(true);
  const [paused,setPaused] = useState(false);
  const buttons = useRef<(HTMLButtonElement|null)[]>([]);
  useEffect(()=>{
    const update = () => {
      const index = services.findIndex(s=>location.hash === "#show-"+s.id);
      if(index >= 0) { setSelected(index); setExpanded(true); }
    };
    update();
    window.addEventListener("hashchange",update);
    return ()=>window.removeEventListener("hashchange",update);
  },[]);
  function select(index: number, toggle = false) {
    setExpanded(!(toggle && selected===index && expanded));
    setSelected(index);
    if(location.hash.startsWith("#show-")) history.replaceState(history.state,"","#show-"+services[index].id);
  }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index:number) {
    const count = services.length;
    const next: Record<string,number> = {ArrowDown:(index+1)%count,ArrowUp:(index+count-1)%count,Home:0,End:count-1};
    if (!Object.hasOwn(next,event.key)) return;
    event.preventDefault();
    select(next[event.key]);
    buttons.current[next[event.key]]?.focus();
  }
  const toggleMotion = () => setPaused(value=>!value);
  const service = services[selected];
  return <section id="services" className={styles.section} aria-labelledby="services-heading" data-loop data-paused={paused}>
    <div className={"container block "+layout.about}>
      {services.map(s=><span className={styles.anchor} id={"show-"+s.id} key={s.id}/>)}
      <div className={layout.intro}>
        <p className="eyebrow">What we do</p>
        <h2 id="services-heading">Technology <span>for what’s next.</span></h2>
        <p>From your first prototype to a live platform, we build the software, AI tools and cloud systems your team relies on.</p>
      </div>
      <div className={layout.steps}>
        {services.map((s,i)=>{
          const open = expanded && selected===i;
          const Icon = icons[s.id];
          return <div className={layout.step+" "+styles.service} data-selected={selected===i} key={s.id}>
            <h3><button type="button" ref={el=>{buttons.current[i]=el;}}
              aria-expanded={open} aria-controls={"service-"+s.id}
              onClick={()=>select(i,true)} onKeyDown={event=>navigate(event,i)}>
              <span><Icon size={21} strokeWidth={1.6}/></span>{s.title}
              <small aria-hidden="true">0{i+1}</small>
              {open ? <Minus size={18}/> : <Plus size={18}/>}
            </button></h3>
            <div id={"service-"+s.id} hidden={!open}>
              <p>{s.description}</p>
              {open && <details className={styles.capabilities}>
                <summary>View capabilities <ChevronDown size={15}/></summary>
                <ul>{s.capabilities.map((item,index)=><li key={item} style={{"--order": index} as CSSProperties}>
                  <Check size={14} aria-hidden="true"/>{item}
                </li>)}</ul>
              </details>}
            </div>
          </div>;
        })}
        <a href="#portfolio" className="btn btn-outline">Explore our work <ArrowUpRight size={17}/></a>
      </div>
      <Detail service={service} paused={paused} toggleMotion={toggleMotion}
        changeService={direction=>select((selected+direction+services.length)%services.length)}/>
    </div>
  </section>;
}
