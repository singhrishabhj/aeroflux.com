import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const stages = [
  { label: "Air Intake", desc: "Ambient air drawn in", color: "#94a3b8" },
  { label: "Pre Filtration", desc: "G3–G4: coarse particles", color: "#60a5fa" },
  { label: "Fine Filtration", desc: "M5–F9: fine dust & pollen", color: "#38bdf8" },
  { label: "HEPA Filtration", desc: "H13–H14: 99.97% efficiency", color: "#06b6d4" },
  { label: "Pure Clean Air", desc: "ISO Class 5 output", color: "#22c55e" },
];

function Particle({ delay, stage }: { delay: number; stage: number }) {
  return (
    <motion.div
      className="absolute w-1.5 h-1.5 rounded-full"
      style={{
        top: `${30 + Math.random() * 40}%`,
        backgroundColor: stages[Math.min(stage, 4)].color,
        boxShadow: `0 0 6px ${stages[Math.min(stage, 4)].color}`,
      }}
      initial={{ x: `${stage * 20}%`, opacity: 0 }}
      animate={{ x: `${stage * 20 + 20}%`, opacity: [0, 1, 0] }}
      transition={{
        duration: 1.5,
        delay,
        repeat: Infinity,
        repeatDelay: 1.5,
        ease: "easeInOut",
      }}
    />
  );
}

export function AirflowViz() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-[#0d2660] to-primary opacity-80" />
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Progress bar at top */}
        <div className="w-full bg-white/10 h-1 rounded mb-16 overflow-hidden">
          <motion.div 
            className="h-full bg-accent"
            initial={{ width: "0%" }}
            animate={inView ? { width: "100%" } : { width: "0%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 mb-4 rounded-full bg-accent/20 text-accent text-sm font-semibold tracking-wider uppercase border border-accent/30">
            Filtration Process
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            How Aeroflux Works
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Multi-stage filtration engineered to deliver ISO-class purity from industrial-grade intake.
          </p>
        </motion.div>

        {/* Flow Diagram */}
        <div className="relative flex flex-col lg:flex-row items-stretch gap-0 max-w-5xl mx-auto">
          {/* Particle track */}
          <div className="hidden lg:block absolute top-1/2 -translate-y-1/2 left-0 right-0 h-12 overflow-hidden pointer-events-none">
            {Array.from({ length: 30 }).map((_, i) => (
              <Particle key={i} delay={i * 0.2} stage={Math.floor(i / 6)} />
            ))}
          </div>

          {stages.map((stage, idx) => (
            <div key={idx} className="flex lg:flex-col items-center flex-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * idx }}
                className="relative flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/40 hover:bg-white/10 transition-all duration-300 flex-1 w-full overflow-hidden"
              >
                {/* Pulsing cyan dot */}
                <div className="absolute top-3 left-3 w-2 h-2 rounded-full bg-accent animate-pulse" />

                {/* Stage number */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold mb-4 border-2 relative z-10"
                  style={{
                    borderColor: stage.color,
                    color: stage.color,
                    boxShadow: `0 0 20px ${stage.color}40`,
                    backgroundColor: `${stage.color}15`,
                  }}
                >
                  {idx === 4 ? "✓" : `0${idx + 1}`}
                </div>

                {/* Animated horizontal bars representing filter media */}
                <div className="w-full flex flex-col gap-1 mb-4 relative z-10">
                  {Array.from({ length: idx === 2 ? 5 : idx === 3 ? 7 : 3 }).map((_, j) => (
                    <motion.div
                      key={j}
                      className="h-0.5 rounded-full mx-auto"
                      style={{ backgroundColor: stage.color, opacity: 0.4 + j * 0.1, width: `${60 + j * 5}%` }}
                      animate={{ scaleX: [0.95, 1.05, 0.95] }}
                      transition={{ duration: 2 + j * 0.3, repeat: Infinity, ease: "easeInOut" }}
                    />
                  ))}
                </div>

                <h3 className="text-white font-bold text-base mb-1 relative z-10">{stage.label}</h3>
                <p className="text-white/50 text-xs leading-relaxed relative z-10">{stage.desc}</p>
              </motion.div>

              {/* Arrow connector */}
              {idx < stages.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.15 * idx + 0.3 }}
                  className="flex-shrink-0 px-2 text-accent/60"
                >
                  <ArrowRight className="w-5 h-5 lg:rotate-0 rotate-90" />
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 flex items-center justify-center gap-6 flex-wrap"
        >
          {["EN1822 Certified", "Low Pressure Drop", "High Airflow", "Energy Efficient"].map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 rounded-full text-sm font-medium text-accent border border-accent/30 bg-accent/10"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}