import Image from "next/image";
import { useId } from "react";
import { CloudUpload, Code2, Database, GitBranch } from "lucide-react";
import styles from "./ServiceShowcase.module.css";

function Signal({ path }: { path: string }) {
  return <g fill="none" strokeLinecap="round">
    <path d={path} stroke="#267483" strokeWidth="1.4"/>
    <path d={path} pathLength="100" className={styles.signal} stroke="#9dffff" strokeWidth="2.7"/>
  </g>;
}

function ProductStack({ material }: { material: string }) {
  return <g>
    <ellipse cx="274" cy="248" rx="135" ry="26" fill="#06cad7" opacity=".08"/>
    {[{ y:180, title:"DATA", x:419 },{ y:137, title:"API", x:433 },{ y:94, title:"APP", x:419 }].map(({y,title,x},i)=><g key={title} transform={"translate(267 "+y+")"}>
      <g className={styles.plate} style={{animationDelay:(i*.28)+"s"}}>
        <path d="M-110 -4 0 -52 109 -5 109 5 0 54 -110 6Z" fill="#092932" stroke="#298894"/>
        <path d="M-110 -4 0 -54 109 -5 0 45Z" fill={"url(#"+material+")"} stroke="#68d9e2" strokeWidth="1.4"/>
        <path className={styles.circuit} pathLength="100" d="M-90 -4 0 -45 88 -5 0 35Z" fill="none" stroke="#65d7dd" opacity=".35"/>
        {i===2 ? <Code2 x="-20" y="-23" width="41" height="36" color="#baffff"/> :
          <path d="m-34 7 13-6 8 4 12-6 14 6 24-11" fill="none" stroke="#5cd9e3"/>}
      </g>
      <path d={"M104 -4h14l12 -12h"+(x-387)} fill="none" stroke="#3a7580"/>
      <text x={x-255} y="-13" className={styles.diagramLabel}>{title}</text>
    </g>)}
  </g>;
}

function ResponsiveDevices({ material }: { material:string }) {
  return <g>
    <g transform="translate(103 51)">
      <rect x="0" y="0" width="284" height="166" rx="12" fill={"url(#"+material+")"} stroke="#64c2cb" strokeWidth="1.7"/>
      <path d="M1 27h282" stroke="#3b8791"/>
      {[15,24,33].map(x=><circle key={x} cx={x} cy="14" r="2.2" fill="#7fbac0"/>)}
      <rect x="17" y="43" width="58" height="106" rx="4" fill="#071e27"/>
      {[58,75,92,109].map(y=><path key={y} d={"M27 "+y+"h31"} stroke="#46727e" strokeWidth="3"/>)}
      <rect x="90" y="44" width="171" height="69" rx="5" fill="#072932" stroke="#28616e"/>
      <path d="m101 96 28 -9 21 4 26 -22 24 7 23 -13 23 -5" fill="none" stroke="#76f6fa" strokeWidth="2.5" pathLength="100" className={styles.chart}/>
      <path d="M92 127h56m-56 10h92" stroke="#47919b" strokeWidth="3"/>
      <path d="M115 166v13h51v-13m-69 16h88" fill="none" stroke="#449ca9" strokeWidth="2"/>
    </g>
    <g className={styles.phone}>
      <rect x="348" y="105" width="78" height="137" rx="11" fill="#041116" stroke="#8cf5f7" strokeWidth="2"/>
      <rect x="354" y="114" width="66" height="117" rx="7" fill={"url(#"+material+")"}/>
      <path d="M374 118h25m-35 18h34" stroke="#80bcc4" strokeWidth="2.5"/>
      {[27,16,34,24,39].map((h,i)=><rect key={h} className={styles.bar} style={{animationDelay: `${-i*.45}s`}} x={363+i*10} y={191-h} width="6" height={h} rx="2" fill="#58d7df" opacity={.52+i*.09}/>)}
      <path d="M363 202h45m-45 9h31" stroke="#5c9ea6" strokeWidth="2.5"/>
    </g>
  </g>;
}

function CloudPipeline({ material }: { material:string }) {
  return <g>
    <Signal path="M266 108v27q0 10-10 10H151q-10 0-10 10v15"/>
    <Signal path="M267 108v63"/>
    <Signal path="M268 108v27q0 10 10 10h105q10 0 10 10v15"/>
    <rect x="224" y="37" width="86" height="72" rx="18" fill={"url(#"+material+")"} stroke="#64dce5"/>
    <CloudUpload x="243" y="49" width="48" height="46" color="#a2faff" strokeWidth={1.45}/>
    {[{x:141,title:"Build",icon:GitBranch},{x:267,title:"Test",icon:Code2},{x:393,title:"Deploy",icon:Database}].map(({x,title,icon:Icon})=><g key={title}>
      <rect x={x-44} y="171" width="88" height="51" rx="8" fill={"url(#"+material+")"} stroke="#347f8c"/>
      <Icon x={x-12} y="182" width="24" height="24" color="#91edf1" strokeWidth={1.45}/>
      <text x={x} y="243" textAnchor="middle" className={styles.diagramLabel}>{title}</text>
    </g>)}
  </g>;
}

export function ServiceVisual({ id, focus }: { id: string; focus: [number, number] }) {
  const material = useId();
  const marker = <span className={styles.focusMark} style={{left:focus[0]+"%",top:focus[1]+"%"}}/>;
  if (id==="ai-solutions") return <div className={styles.art} aria-hidden="true">
    <Image className={styles.aiImage} src="/assets/images/ai-ecosystem.png" alt="" width={1672} height={941} sizes="(max-width:900px) 90vw, (max-width:1536px) 47vw, 710px"/>
    <svg viewBox="0 0 560 315" className={styles.aiOverlay}>
      <Signal path="M164 94C224 108 170 115 220 132"/><Signal path="M341 126C382 118 346 104 399 94"/>
      <Signal path="M151 208Q184 199 213 184"/><Signal path="M358 185Q384 200 411 211"/>
    </svg>{marker}
  </div>;
  return <div className={styles.art} aria-hidden="true"><svg viewBox="50 10 440 260" className={styles.vector}>
    <defs><linearGradient id={material} x1="0%" y1="0%" x2="100%" y2="100%"><stop stopColor="#174954"/><stop offset=".45" stopColor="#09262f"/><stop offset="1" stopColor="#03151c"/></linearGradient></defs>
    {id==="product-engineering" ? <ProductStack material={material}/> : id==="web-mobile" ? <ResponsiveDevices material={material}/> : <CloudPipeline material={material}/>}
  </svg>{marker}</div>;
}
