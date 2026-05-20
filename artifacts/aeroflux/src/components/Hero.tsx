import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight, ArrowRight } from "lucide-react";

const slides = [
  {
    title: "Engineering Clean Air Solutions",
    subtitle: "Advanced HVAC & HEPA filtration systems engineered for critical industrial environments.",
  },
  {
    title: "Advanced Industrial Air Filtration",
    subtitle: "High-performance filtration technology for pharmaceutical, healthcare, and manufacturing sectors.",
  },
  {
    title: "Trusted HVAC & Cleanroom Experts",
    subtitle: "Reliable airflow engineering designed for modern industrial infrastructure.",
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-background dark:bg-[#0B1F4D]">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="flex flex-col gap-6 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium w-fit border border-accent/20"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            ISO & EN Compliant Filtration
          </motion.div>

          <div className="h-[240px] md:h-[280px] lg:h-[320px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col gap-4"
              >
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tight">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-lg md:text-xl text-foreground/70 max-w-xl leading-relaxed">
                  {slides[currentSlide].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center gap-4 mt-4"
          >
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-base shadow-lg shadow-primary/25">
              Explore Products <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base border-border hover:bg-secondary/5">
              Get In Touch
            </Button>
          </motion.div>

          <div className="flex items-center gap-8 mt-8">
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-foreground">99.97%</span>
              <span className="text-sm text-foreground/60">HEPA Efficiency</span>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-foreground">15+</span>
              <span className="text-sm text-foreground/60">Years Expertise</span>
            </div>
          </div>
        </div>

        {/* Visual Art Piece */}
        <div className="relative h-[500px] lg:h-[600px] hidden md:flex items-center justify-center perspective-[1000px]">
          <motion.div 
            animate={{ 
              rotateY: [0, 5, 0, -5, 0],
              rotateX: [5, 0, -5, 0, 5]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="relative w-full h-full flex items-center justify-center transform-style-3d"
          >
            {/* Platform */}
            <div className="absolute bottom-10 w-64 h-16 rounded-[100%] bg-accent/20 blur-xl"></div>
            
            {/* Concentric Filter Layers */}
            {[1, 2, 3].map((layer) => (
              <motion.div
                key={layer}
                animate={{ 
                  y: [0, -10, 0],
                  scale: [1, 1.02, 1]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  delay: layer * 0.5,
                  ease: "easeInOut"
                }}
                className={`absolute rounded-full border border-accent/30 shadow-[0_0_30px_rgba(6,182,212,0.1)]`}
                style={{
                  width: `${layer * 120}px`,
                  height: `${layer * 120}px`,
                  opacity: 1 - layer * 0.2,
                  zIndex: 10 - layer
                }}
              >
                <div className="absolute inset-0 rounded-full border-t border-accent/50 animate-spin-slow" style={{ animationDuration: `${layer * 3}s` }}></div>
              </motion.div>
            ))}

            {/* Core Glow */}
            <div className="absolute w-20 h-20 bg-accent rounded-full blur-2xl opacity-40 animate-pulse"></div>

            {/* Floating Particles */}
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                initial={{ 
                  opacity: 0, 
                  x: (Math.random() - 0.5) * 300, 
                  y: 200 
                }}
                animate={{ 
                  opacity: [0, 1, 0], 
                  y: -200,
                  x: (Math.random() - 0.5) * 300
                }}
                transition={{ 
                  duration: 2 + Math.random() * 2, 
                  repeat: Infinity,
                  delay: Math.random() * 2
                }}
                className="absolute w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_5px_rgba(6,182,212,0.8)]"
              />
            ))}

            {/* Badges */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 right-10 bg-background/80 backdrop-blur-md border border-border px-4 py-2 rounded-lg shadow-xl"
            >
              <span className="text-sm font-semibold text-foreground">EN1822 Compliant</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-32 left-10 bg-background/80 backdrop-blur-md border border-border px-4 py-2 rounded-lg shadow-xl"
            >
              <span className="text-sm font-semibold text-foreground">Custom HVAC</span>
            </motion.div>
          </motion.div>
        </div>

      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentSlide === idx ? "w-8 bg-accent" : "w-2 bg-foreground/20"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
