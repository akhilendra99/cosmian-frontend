interface WaveProps { variant: "hero" | "corner" | "banner" }

export function Wave({ variant }: WaveProps) {
  const id = "wave-" + variant;
  const isCorner = variant === "corner";
  const count = isCorner ? 35 : 39;
  function curve(i: number) {
    const t = i / count;
    if (isCorner) return `M-24 ${128-t*133} C80 ${125-t*86} 150 ${-13+t*15} 302 ${-43+t*16}`;
    return `M-30 ${94+t*33} C200 ${143+t*22} 389 ${141-t*45} 588 ${87-t*16} S888 ${44+t*8} 1030 ${77-t*29} S1300 ${155-t*15} 1475 ${53-t*82}`;
  }
  return <svg aria-hidden="true" className={`wave ${id}`} viewBox={isCorner ? "0 0 300 134" : "0 0 1440 150"} preserveAspectRatio="none">
    <defs>
      <linearGradient id={id}><stop stopColor="#0095aa" stopOpacity={isCorner ? ".9" : "0"}/><stop offset=".26" stopColor="#007d90" stopOpacity=".22"/><stop offset=".57" stopColor="#11e3ee" stopOpacity=".82"/><stop offset=".76" stopColor="#066274" stopOpacity=".65"/><stop offset="1" stopColor="#32e9fa"/></linearGradient>
      <filter id={id+"-blur"} x="-10%" y="-45%" width="120%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
    </defs>
    <g fill="none" stroke={`url(#${id})`}>
      {Array.from({length:count}, (_,i)=><path key={i} d={curve(i)} strokeDasharray={variant === "banner" ? "1 3.1" : undefined} opacity={.18 + .33*(1-i/count)} strokeWidth={variant === "banner" ? 1.2 : .72}/>)}
      <path d={curve(0)} strokeWidth="6" filter={`url(#${id}-blur)`} opacity=".7"/>
      <path d={curve(0)} strokeWidth="1.4"/>
    </g>
  </svg>;
}
