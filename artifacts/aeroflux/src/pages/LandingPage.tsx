import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Products } from "../components/Products";
import { Industries } from "../components/Industries";
import { Stats } from "../components/Stats";
import { AirflowViz } from "../components/AirflowViz";
import { TechExcellence } from "../components/TechExcellence";
import { WhyAeroflux } from "../components/WhyAeroflux";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export default function LandingPage() {
  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />
      <Products />
      <Industries />
      <AirflowViz />
      <TechExcellence />
      <Stats />
      <WhyAeroflux />
      <Contact />
      <Footer />
    </div>
  );
}
