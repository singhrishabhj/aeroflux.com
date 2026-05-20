import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const metrics = [
  { label: "HEPA Efficiency", value: 99.97, unit: "%", desc: "H13 Class — EN1822 tested" },
  { label: "Airflow Optimization", value: 96, unit: "%", desc: "Low resistance media" },
  { label: "Energy Efficiency", value: 91, unit: "%", desc: "vs. standard filters" },
  { label: "Service Life", value: 88, unit: "%", desc: "Longer than industry avg." },
];

const standards = [
  { code: "EN1822", desc: "HEPA & ULPA filter testing" },
  { code: "EN779", desc: "General ventilation filters" },
  { code: "ISO 14644", desc: "Cleanroom classification" },
  { code: "ASHRAE 52.2", desc: "MERV rating standard" },
];

function CircleGauge({ value, label, unit, desc, delay }: { value: number; label: string; unit: string; desc: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDash = inView ? (value / 100) * circumference : 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center text-center"
    >
      <div className="relative w-36 h-36 mb-4">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
          <circle
            cx="64" cy="64" r={radius}
            fill="none"
            stroke="rgba(6,182,212,0.1)"
            strokeWidth="8"
          />
          <motion.circle
            cx="64" cy="64" r={radius}
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: inView ? circumference - strokeDash : circumference }}
            transition={{ duration: 1.5, delay: delay + 0.2, ease: "easeOut" }}
            style={{ filter: "drop-shadow(0 0 8px rgba(6,182,212,0.6))" }}
          />
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1E40AF" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-2xl font-bold text-accent"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: delay + 0.5 }}
          >
            {value}{unit}
          </motion.span>
        </div>
      </div>
      <h4 className="font-bold text-foreground text-sm mb-1">{label}</h4>
      <p className="text-foreground/50 text-xs">{desc}</p>
    </motion.div>
  );
}

export function TechExcellence() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 mb-4 rounded-full bg-accent/10 text-accent text-sm font-semibold tracking-wider uppercase">
            Engineering Precision
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Technical Excellence
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Every Aeroflux product is engineered to exceed industry benchmarks — not merely meet them.
          </p>
        </motion.div>

        {/* Gauges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-20">
          {metrics.map((m, i) => (
            <CircleGauge key={i} {...m} delay={i * 0.15} />
          ))}
        </div>

        {/* Standards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {standards.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
              className="p-6 rounded-2xl border border-border bg-card hover:border-accent/40 hover:shadow-[0_8px_30px_-8px_rgba(6,182,212,0.15)] transition-all duration-300 text-center group"
            >
              <div className="text-2xl font-bold text-primary group-hover:text-accent transition-colors mb-2 font-mono tracking-wide">
                {s.code}
              </div>
              <p className="text-foreground/60 text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
