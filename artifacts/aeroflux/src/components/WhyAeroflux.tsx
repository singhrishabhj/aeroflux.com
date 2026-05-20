import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu, Wrench, ShieldCheck, Award, Headphones, Clock } from "lucide-react";

const reasons = [
  {
    icon: Cpu,
    title: "Engineering Excellence",
    desc: "In-house R&D with a dedicated team of filtration engineers designing each product for real-world industrial demands.",
  },
  {
    icon: Wrench,
    title: "Custom Manufacturing",
    desc: "Non-standard dimensions, exotic media grades, and application-specific configurations built to your exact specs.",
  },
  {
    icon: ShieldCheck,
    title: "Industrial Reliability",
    desc: "Rigorous quality control at every stage — from raw media sourcing to finished product testing against EN and ISO standards.",
  },
  {
    icon: Award,
    title: "Premium Quality Standards",
    desc: "ISO 9001:2015 certified manufacturing processes with full traceability and documentation for regulated industries.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    desc: "Dedicated application engineers available around the clock for system design, troubleshooting, and replacement guidance.",
  },
  {
    icon: Clock,
    title: "Long-lasting Performance",
    desc: "Extended service life media with optimized dust-holding capacity reduces maintenance frequency and total cost of ownership.",
  },
];

export function WhyAeroflux() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="about" className="py-24 bg-muted relative overflow-hidden">
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 items-end mb-16"
        >
          <div>
            <div className="inline-block px-3 py-1 mb-4 rounded-full bg-accent/10 text-accent text-sm font-semibold tracking-wider uppercase">
              Why Choose Us
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground leading-tight">
              Built Different.<br />
              <span className="text-primary">Built Better.</span>
            </h2>
          </div>
          <p className="text-foreground/60 text-lg leading-relaxed">
            Aeroflux is not a catalogue company. Every product we ship is engineered with purpose — designed for the application, built to last, and backed by engineers who understand what's at stake.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, idx) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-accent/40 hover:shadow-[0_12px_40px_-10px_rgba(6,182,212,0.12)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/5 group-hover:bg-accent/10 flex items-center justify-center mb-6 transition-colors">
                  <Icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {r.title}
                </h3>
                <p className="text-foreground/60 text-sm leading-relaxed">{r.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
