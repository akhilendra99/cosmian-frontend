"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowUpRight, Check, ChevronDown, Pause, Play } from "lucide-react";
import { services, type Service } from "./content";
import { serviceWorkflows } from "./serviceWorkflows";
import { ServiceVisual } from "./ServiceVisual";
import styles from "./ServiceShowcase.module.css";

interface DetailProps {
  service: Service;
  paused: boolean;
  toggleMotion: () => void;
}

function Detail({ service, paused, toggleMotion }: DetailProps) {
  const [step, setStep] = useState(0);
  const workflow = serviceWorkflows[service.id];
  return <div className={styles.detail}>
    <div className={styles.overview}>
      <div className={styles.intro}><h3>{service.title}</h3><p>{service.description}</p></div>
      <div className={styles.stage}>
        <ServiceVisual id={service.id} focus={workflow[step].focus}/>
        <button type="button" className={styles.motionButton} aria-label={paused ? "Resume diagram animation" : "Pause diagram animation"} onClick={toggleMotion}>
          {paused ? <Play size={13}/> : <Pause size={13}/>}
        </button>
      </div>
    </div>
    <div className={styles.workflow}>
      <div className={styles.steps} role="group" aria-label={service.title+" workflow"}>
        {workflow.map((item,i)=><button key={item.label} aria-pressed={step===i} onClick={()=>setStep(i)}>{item.label}</button>)}
      </div>
      <p aria-live="polite" aria-atomic="true">{workflow[step].description}</p>
    </div>
    <div className={styles.capabilities}><h4>Capabilities</h4>
      <ul>{service.capabilities.map((item,index)=><li key={item} style={{"--order": index} as CSSProperties}>
        <Check size={14} aria-hidden="true"/><span>{item}</span>
      </li>)}</ul>
    </div>
  </div>;
}

function ServiceLabel({ service, index }: { service: Service; index: number }) {
  return <><span className={styles.icon}><Image src={"/assets/icons/"+service.icon+".svg"} alt="" width={23} height={23}/></span>
    <span className={styles.label}>{service.title}</span><small aria-hidden="true">{String(index+1).padStart(2,"0")}</small></>;
}

export function ServiceShowcase() {
  const [selected,setSelected] = useState(0);
  const [expanded,setExpanded] = useState(true);
  const [paused,setPaused] = useState(false);
  const tabs = useRef<(HTMLButtonElement|null)[]>([]);
  useEffect(()=>{
    const update = () => {
      const index = services.findIndex(s=>location.hash === "#show-"+s.id);
      if(index >= 0) { setSelected(index); setExpanded(true); }
    };
    update();
    window.addEventListener("hashchange",update);
    return ()=>window.removeEventListener("hashchange",update);
  },[]);
  function select(index: number, accordion = false) {
    setExpanded(!(accordion && selected===index && expanded));
    setSelected(index);
    if(location.hash.startsWith("#show-")) history.replaceState(history.state,"","#show-"+services[index].id);
  }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index:number) {
    const count = services.length;
    const next: Record<string,number> = {ArrowDown:(index+1)%count,ArrowUp:(index+count-1)%count,Home:0,End:count-1};
    if (!Object.hasOwn(next,event.key)) return;
    event.preventDefault();
    select(next[event.key]);
    tabs.current[next[event.key]]?.focus();
  }
  const toggleMotion = () => setPaused(value=>!value);
  return <section id="services" className={styles.section} aria-labelledby="services-heading" data-loop data-paused={paused}>
    <div className={"container block "+styles.inner}>
      {services.map(s=><span className={styles.anchor} id={"show-"+s.id} key={s.id}/>)}
      <div className={styles.heading}>
        <div><p className="eyebrow">What we do</p><h2 id="services-heading">Technology Solutions <em>for What’s Next.</em></h2></div>
        <p>We design, engineer, and deliver digital solutions that help businesses innovate, operate efficiently, and scale with confidence.</p>
      </div>
      <div className={styles.workspace}>
        <div className={styles.rail} role="tablist" aria-label="Engineering services" aria-orientation="vertical" style={{"--selected":selected,"--count":services.length} as CSSProperties}>
          <span className={styles.indicator} aria-hidden="true"/>
          {services.map((s,i)=><button key={s.id} id={"tab-"+s.id} role="tab" ref={el=>{tabs.current[i]=el;}} aria-selected={selected===i} tabIndex={selected===i ? 0 : -1} aria-controls={"panel-"+s.id}
            onClick={()=>select(i)} onKeyDown={event=>navigate(event,i)}>
            <ServiceLabel service={s} index={i}/><ArrowUpRight className={styles.tabArrow} size={16} aria-hidden="true"/>
          </button>)}
        </div>
        <div className={styles.panels}>{services.map((s,i)=><div key={s.id} role="tabpanel" id={"panel-"+s.id} aria-labelledby={"tab-"+s.id} tabIndex={0} hidden={selected!==i}>
          {selected===i && <Detail service={s} paused={paused} toggleMotion={toggleMotion}/>}
        </div>)}</div>
        <div className={styles.accordion}>{services.map((s,i)=>{
          const open = expanded && selected===i;
          return <div className={styles.fold} key={s.id}>
            <button className={styles.foldButton} id={"fold-"+s.id} aria-expanded={open} aria-controls={"accordion-"+s.id} onClick={()=>select(i,true)}>
              <ServiceLabel service={s} index={i}/><ChevronDown size={17} aria-hidden="true"/>
            </button>
            <div className={styles.drawer} data-open={open} inert={!open} aria-hidden={!open} id={"accordion-"+s.id} role="region" aria-labelledby={"fold-"+s.id}>
              <div>{open && <Detail service={s} paused={paused} toggleMotion={toggleMotion}/>}</div>
            </div>
          </div>;
        })}</div>
      </div>
    </div>
  </section>;
}
