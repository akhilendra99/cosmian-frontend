"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Brand } from "./Brand";
import { primaryMenu } from "./primaryMenu";

const compactLayout = "(max-width: 1099px)";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function dismiss() {
    setMobileOpen(false);
    setExpanded(null);
  }

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) dismiss();
    };
    const breakpoint = matchMedia(compactLayout);
    update();
    breakpoint.addEventListener("change", dismiss);
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("pointerdown", outside);
    return () => {
      breakpoint.removeEventListener("change", dismiss);
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  useEffect(() => {
    if (!expanded && !mobileOpen) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (expanded) {
        if (header.current?.contains(document.activeElement)) document.getElementById("trigger-"+expanded)?.focus();
        setExpanded(null);
      } else {
        dismiss();
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [expanded, mobileOpen]);

  return <header ref={header} className={scrolled || expanded || mobileOpen ? "navbar is-scrolled" : "navbar"}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) dismiss(); }}
    onPointerLeave={event => {
      if (event.pointerType === "mouse" && !matchMedia(compactLayout).matches &&
        !header.current?.querySelector(".mega-panel:focus-within")) setExpanded(null);
    }}>
    <div className="container nav-inner">
      <Brand linked={false}/>
      <button ref={toggle} type="button" className="menu-toggle" aria-label={mobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileOpen} aria-controls="primary-nav" onClick={() => { setMobileOpen(!mobileOpen); setExpanded(null); }}>
        {mobileOpen ? <X/> : <Menu/>}
      </button>
      <nav id="primary-nav" aria-label="Main navigation" className={mobileOpen ? "primary-nav open" : "primary-nav"}>
        <ul className="nav-items">{primaryMenu.map(({label, groups, callout}) => {
          const active = expanded === label;
          const id = "mega-"+label;
          return <li key={label} className="nav-item" onPointerEnter={event => {
            if (event.pointerType === "mouse" && !matchMedia(compactLayout).matches) setExpanded(groups ? label : null);
          }}>
            {groups ? <>
              <button id={"trigger-"+label} className="nav-trigger" type="button" aria-expanded={active} aria-controls={id}
                onFocus={() => setExpanded(previous => previous === label ? previous : null)}
                onClick={event => {
                  if (event.detail && !matchMedia(compactLayout).matches && matchMedia("(hover: hover)").matches) setExpanded(label);
                  else setExpanded(active ? null : label);
                }}>
                {label}<ChevronDown size={13} aria-hidden="true"/>
              </button>
              <div className={"mega-panel"+(groups.length>1 ? " mega-wide" : "")} id={id}
                role="region" aria-labelledby={"trigger-"+label} inert={!active} aria-hidden={!active}>
                <div className="mega-inner" tabIndex={active ? 0 : -1}>
                  <div className="mega-groups">{groups.map(({heading,items})=><div key={heading ?? label} className="mega-group">
                    {heading && <h2>{heading}</h2>}
                    <ul>{items.map(item=><li key={item}>{item}</li>)}</ul>
                  </div>)}</div>
                  {callout && <p className="mega-callout">{callout} <ArrowRight size={16} aria-hidden="true"/></p>}
                </div>
              </div>
            </> : <span className={"nav-label"+(label==="Contact Us" ? " nav-contact" : "")} aria-current={label==="Home" ? "page" : undefined}>{label}</span>}
          </li>;
        })}</ul>
      </nav>
    </div>
  </header>;
}
