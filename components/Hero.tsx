import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroFilm } from "./HeroFilm";

export function Hero() {
  return <section className="hero" aria-labelledby="hero-heading">
    <HeroFilm/>
    <div className="container hero-layout"><div className="hero-copy">
      <p className="hero-tagline">Your Vision. Our Technology. Extraordinary Results.</p>
      <h1 id="hero-heading" aria-label="Think Beyond. Build Beyond.">
        <span className="headline-line"><span>Think Beyond.</span></span>
        <span className="headline-line" data-loop><em>Build Beyond.</em></span>
      </h1>
      <p className="hero-description">We turn bold ideas into intelligent technology, shaping a smarter and more connected future.</p>
      <div className="hero-actions">
        <a className="btn btn-primary" href="#services">Explore Our Expertise <ArrowRight size={17}/></a>
        <a className="btn btn-secondary" href="#contact">Let’s Talk <ArrowUpRight size={16}/></a>
      </div>
    </div>
    <a className="scroll-down" href="#engineering"><ArrowDown size={15}/> Scroll to explore</a></div>
  </section>;
}
