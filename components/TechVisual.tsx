import { Box, CloudUpload, Infinity as InfinityIcon } from "lucide-react";
import type { CSSProperties } from "react";

// Draw every bevel from the same rounded diamond so that the glass layers align.
const face = "M-126 -4 L-10 -66 Q0 -71 10 -66 L126 -4 Q134 0 126 5 L10 68 Q0 73 -10 68 L-126 5 Q-134 0 -126 -4Z";
const side = "M-131 0 Q-131 4 -126 6 L-10 69 Q0 74 10 69 L126 6 Q131 3 131 0 L131 11 Q131 15 126 18 L10 81 Q0 86 -10 81 L-126 18 Q-131 15 -131 11Z";

function Materials({ id }: { id: string }) {
  return <defs>
    <radialGradient id={id+"-air"}><stop stopColor="#00758b" stopOpacity=".7"/><stop offset=".5" stopColor="#004753" stopOpacity=".34"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
    <radialGradient id={id+"-beam"}><stop stopColor="#7effff" stopOpacity=".86"/><stop offset=".25" stopColor="#00d9ee" stopOpacity=".6"/><stop offset=".68" stopColor="#00748e" stopOpacity=".21"/><stop offset="1" stopColor="#00748e" stopOpacity="0"/></radialGradient>
    <radialGradient id={id+"-pool"}><stop stopColor="#8cffff" stopOpacity=".92"/><stop offset=".13" stopColor="#06efff" stopOpacity=".78"/><stop offset=".52" stopColor="#009bb9" stopOpacity=".42"/><stop offset="1" stopColor="#00657d" stopOpacity="0"/></radialGradient>
    <linearGradient id={id+"-glass"} x1=".08" y1="0" x2=".83" y2="1" gradientUnits="objectBoundingBox">
      <stop stopColor="#61f8ff"/><stop offset=".16" stopColor="#087488"/><stop offset=".36" stopColor="#032b38"/><stop offset=".65" stopColor="#01161f"/><stop offset=".86" stopColor="#064555"/><stop offset="1" stopColor="#35efff"/>
    </linearGradient>
    <linearGradient id={id+"-edge"}><stop stopColor="#ebffff"/><stop offset=".13" stopColor="#00a3ba"/><stop offset=".43" stopColor="#01e9f4"/><stop offset=".50" stopColor="#eeffff"/><stop offset=".55" stopColor="#00dbee"/><stop offset=".92" stopColor="#015a77"/><stop offset="1" stopColor="#c4ffff"/></linearGradient>
    <linearGradient id={id+"-rim"} x2="1" y2=".7"><stop stopColor="#e3ffff"/><stop offset=".25" stopColor="#28eaff"/><stop offset=".54" stopColor="#067b94"/><stop offset=".79" stopColor="#00718a"/><stop offset="1" stopColor="#a5ffff"/></linearGradient>
    <linearGradient id={id+"-panel"} x1="0" y1="0" x2="1" y2=".85"><stop stopColor="#298a97"/><stop offset=".13" stopColor="#093b48"/><stop offset=".48" stopColor="#03161d"/><stop offset=".78" stopColor="#06212c"/><stop offset="1" stopColor="#0c5868"/></linearGradient>
    <radialGradient id={id+"-star"}><stop stopColor="white"/><stop offset=".14" stopColor="#afffff"/><stop offset=".36" stopColor="#00d9ed" stopOpacity=".8"/><stop offset="1" stopColor="#00aeff" stopOpacity="0"/></radialGradient>
    <filter id={id+"-shine"} x="-55%" y="-65%" width="210%" height="240%"><feGaussianBlur stdDeviation="3.2"/></filter>
  </defs>;
}

function Glint({ id, x, y, size = 9 }: { id: string; x: number; y: number; size?: number }) {
  return <g transform={`translate(${x} ${y})`}><circle r={size} fill={`url(#${id}-star)`}/><path d={`M${-size*1.5} 0 L-1 -.7 0 ${-size*.8} 1 -.7 ${size*1.5} 0 1 .7 0 ${size*.8} -1 .7Z`} fill="#ceffff" opacity=".72"/></g>;
}

function Plate({ id, y, scale = 1, label }: { id: string; y: number; scale?: number; label?: "code" | "AI" }) {
  return <g transform={`translate(0 ${y}) scale(${scale})`}>
    <path d={face} transform="translate(0 10)" fill="none" stroke="#00dffe" strokeWidth="6" opacity=".62" filter={`url(#${id}-shine)`}/>
    <path d={side} fill={`url(#${id}-edge)`} stroke="#7afaff" strokeWidth="1.1"/>
    <path d={face} fill={`url(#${id}-glass)`} stroke={`url(#${id}-rim)`} strokeWidth="2.6"/>
    <path d={face} transform="scale(.93)" fill="none" stroke="#baffff" strokeWidth=".9" opacity=".66"/>
    <path d={face} transform="scale(.83)" fill="none" stroke="#00b6ce" strokeDasharray="45 5 2 3" opacity=".43"/>
    {id === "core" && <g transform="matrix(.88 .47 -.88 .47 0 0)" fill="none" stroke="#41d3e7" strokeWidth=".7" opacity=".48">
      {Array.from({length:9}, (_,i) => <path key={i} d={`M${-58+i*5} -62 v10 l5 5 v9 M62 ${-35+i*8} h-8 l-5 5 h-7 M${-44+i*8} 62 v-6 l-4 -4 v-6`}/>)}
      <rect x="-47" y="-47" width="94" height="94" rx="5" strokeDasharray="14 4 2 3"/>
    </g>}
    {label === "code" && <g transform="translate(0,-1) skewX(-10) scale(1 .87)" stroke="#cbffff" strokeWidth="6.8" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="m-24 -12 -21 12 21 12 M8 -23 -8 23 m32 -35 21 12 -21 12"/>
    </g>}
    {label === "AI" && <text y="14" textAnchor="middle" fill="#c0ffff" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="58" transform="skewX(-12) scale(1 .85)">AI</text>}
    <Glint id={id} x={-126} y={2} size={7}/><Glint id={id} x={1} y={78} size={11}/>
  </g>;
}

const panels = [
  { kind: "ai", matrix: "matrix(.92 .26 -.04 1 141 54)", speed: 6.4 },
  { kind: "cloud", matrix: "matrix(1 -.21 -.04 1 485 106)", speed: 7.3 },
  { kind: "cube", matrix: "matrix(.83 -.18 0 .84 50 288)", speed: 5.8 },
  { kind: "devops", matrix: "matrix(.91 .21 -.03 .85 527 309)", speed: 6.9 },
];

function FloatingPanel({ kind, matrix, speed }: typeof panels[number]) {
  return <g transform={matrix}><g className="panel-float" style={{ "--speed": speed+"s", "--phase": -speed/2+"s" } as CSSProperties}>
    <rect x="-3" y="2" width="108" height="91" rx="13" fill="#04232e" stroke="#077c90"/>
    <rect width="108" height="91" rx="13" fill="url(#core-panel)" stroke="url(#core-rim)" strokeWidth="2"/>
    <rect x="4" y="4" width="100" height="83" rx="10" fill="none" stroke="#4be9fa" opacity=".15"/>
    <path d="M12 14h13 M13 78h7 m3 0h3 M91 14h5" stroke="#84e7ed" opacity=".52" strokeWidth="1.2"/>
    <g color="#59f3fb">
      {kind === "ai" ? <g transform="translate(33 24)" fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="2" y="2" width="37" height="37" rx="4"/><rect x="6" y="6" width="29" height="29" rx="2" opacity=".45"/>
        {[8,16,24,32].map(x=><path key={x} d={`M${x} -5v6 m0 39v6 M-5 ${x}h6 m39 0h6`}/>)}
        <text x="20" y="28" textAnchor="middle" fontSize="22" fontWeight="700" fill="currentColor" stroke="none">AI</text>
      </g> : kind === "cloud" ? <CloudUpload x="24" y="17" width="62" height="55" strokeWidth={1.65}/> :
        kind === "cube" ? <Box x="28" y="19" width="52" height="53" strokeWidth={1.65}/> : <InfinityIcon x="23" y="18" width="65" height="56" strokeWidth={2}/>}
    </g>
  </g></g>;
}

export function HeroTechVisual() {
  return <svg className="tech-visual" viewBox="0 0 660 490" role="img" aria-label="Holographic code processor connected to AI, cloud, product engineering and DevOps panels">
    <Materials id="core"/>
    <ellipse cx="351" cy="255" rx="310" ry="241" fill="url(#core-air)"/>
    <g className="dust">{Array.from({length:82}, (_,i) => <circle key={i} cx={36+(i*197)%579} cy={30+(i*i*17+i*39)%402} r={i%6===0 ? 1.2 : .7} fill="#4bf2ff" opacity={.16+i%5*.095}/>)}</g>
    <g stroke="url(#core-rim)" fill="none" strokeWidth="1" opacity=".55">
      <path className="circuit-line" d="M104 90 C62 171 208 238 334 265 S639 250 608 163"/>
      <path className="circuit-line" d="M94 320 C107 208 229 220 314 179 S468 42 558 93"/>
      <path d="M195 112 C331 136 485 304 571 340 M100 316 Q328 173 522 349" strokeDasharray="3 6" opacity=".53"/>
    </g>
    <g fill="none"><path className="travel-light" d="M104 90 C62 171 208 238 334 265 S639 250 608 163" pathLength="100" stroke="#bfffff" strokeWidth="2" strokeDasharray="1 99"/></g>
    <Glint id="core" x={104} y={90}/><Glint id="core" x={206} y={208}/><Glint id="core" x={425} y={107} size={10}/><Glint id="core" x={606} y={209}/>
    <ellipse cx="340" cy="407" rx="226" ry="66" fill="url(#core-pool)" opacity=".77"/>
    <g transform="translate(340 391) scale(1 .295)">
      <circle r="193" fill="#031820" fillOpacity=".6" stroke="#147181" strokeWidth="1.5"/>
      <circle r="174" fill="none" stroke="#167286" strokeWidth="2" strokeDasharray="2 9" className="ring ring-a"/>
      <circle r="151" fill="#032732" stroke="#03677e" strokeWidth="8"/>
      <circle cy="-9" r="151" fill="#04212a" stroke="url(#core-edge)" strokeWidth="4"/>
      <circle cy="-9" r="149" fill="none" stroke="#04d7ed" strokeWidth="3" strokeDasharray="147 430 18 160" className="ring ring-b"/>
      <circle r="124" fill="url(#core-pool)" stroke="#25e1ed" strokeWidth="1.5"/>
      <circle r="102" fill="none" stroke="#6fe9ed" opacity=".6" strokeWidth="2" strokeDasharray="118 6 3 6" className="ring ring-c"/>
      <circle r="85" fill="none" stroke="#1e8693"/>
    </g>
    <ellipse cx="340" cy="389" rx="105" ry="22" fill="url(#core-pool)"/>
    <ellipse cx="340" cy="365" rx="49" ry="57" fill="url(#core-beam)"/>
    <g stroke="#64f7ff" strokeDasharray="2 6" opacity=".35"><path d="M276 292v91 M404 292v91 M340 265v129"/></g>
    <g transform="translate(340 0)"><g className="core-float">
      <Plate id="core" y={306} scale={.99}/>
      <ellipse cy="282" rx="70" ry="38" fill="url(#core-beam)"/>
      <Plate id="core" y={245} scale={.96}/>
      <Plate id="core" y={231} label="code"/>
    </g></g>
    {panels.map(panel=><FloatingPanel key={panel.kind} {...panel}/>)}
    <Glint id="core" x={197} y={379} size={10}/><Glint id="core" x={343} y={434} size={15}/>
  </svg>;
}

export function AIStackVisual() {
  return <svg viewBox="0 0 440 315" className="ai-stack" role="img" aria-label="Three translucent AI processor layers">
    <Materials id="stack"/><ellipse cx="221" cy="184" rx="219" ry="145" fill="url(#stack-air)"/>
    <ellipse cx="219" cy="260" rx="154" ry="30" fill="url(#stack-pool)" opacity=".52"/>
    <g transform="translate(221 0)"><g className="core-float">
      <Plate id="stack" y={203} scale={.77}/><Plate id="stack" y={154}/><Plate id="stack" y={94} scale={.92} label="AI"/>
    </g></g>
  </svg>;
}
