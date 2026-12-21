import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Marquee } from "../components/Marquee";
import { About, Innovation, WhySection, ContactBanner } from "../components/Sections";
import { ServiceShowcase } from "../components/ServiceShowcase";
import { Industries } from "../components/Industries";
import { Portfolio } from "../components/Portfolio";
import { Footer } from "../components/Footer";
import { DestinationDialog } from "../components/DestinationDialog";
import { MotionVisibility } from "../components/MotionVisibility";

export default function Home() {
  return <div id="home">
    <a className="skip" href="#main">Skip to content</a><Navbar/>
    <main id="main"><Hero/><Marquee/><About/><ServiceShowcase/><Innovation/><Industries/><Portfolio/><WhySection/><ContactBanner/></main>
    <Footer/><DestinationDialog/><MotionVisibility/>
  </div>;
}
