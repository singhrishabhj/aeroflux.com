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
    <section 
      className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden bg-background dark:bg-[#0B1F4D]"
      style={{ backgroundImage: 'linear-gradient(rgba(6,182,212,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.04) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(135deg, rgba(11,31,77,0.08) 0%, transparent 60%)' }} />

      {/* Animated SVG Airflow Waves */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" preserveAspectRatio="none">
        <motion.path
          d="M0,200 Q200,100 400,200 T800,200 T1200,200 T1600,200"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="1"
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M0,400 Q300,300 600,400 T1200,400 T1800,400"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="1.5"
          animate={{ x: [0, -40, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M0,600 Q250,550 500,600 T1000,600 T1500,600"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="0.5"
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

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
            <Button size="lg" data-testid="btn-explore" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-base shadow-lg shadow-primary/25 shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:shadow-[0_0_50px_rgba(6,182,212,0.5)] transition-all duration-300">
              Explore Products <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" data-testid="btn-contact" className="rounded-full px-8 h-14 text-base border-border hover:bg-secondary/5 hover:border-accent/50 transition-all duration-300">
              Get In Touch
            </Button>
          </motion.div>

          {/* Floating Stat Badges */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3 mt-4"
          >
            {['99.97% HEPA', 'EN1822 Certified', '15+ Years', 'Custom HVAC'].map((badge) => (
              <div key={badge} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-accent/20 text-sm font-medium text-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                {badge}
              </div>
            ))}
          </motion.div>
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
            {/* Concentric Filter Layers */}
            {[1, 2, 3, 4, 5].map((layer) => (
              <motion.div
                key={layer}
                animate={{ 
                  y: [0, -5, 0],
                  scale: [1, 1.01, 1]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  delay: layer * 0.4,
                  ease: "easeInOut"
                }}
                className="absolute rounded-full shadow-[0_0_30px_rgba(6,182,212,0.1)]"
                style={{
                  width: `${layer * 80}px`,
                  height: `${layer * 80}px`,
                  opacity: 1 - layer * 0.15,
                  zIndex: 10 - layer
                }}
              >
                <div className="absolute inset-0 rounded-full border border-accent/20 border-t-accent animate-spin-slow" style={{ animationDuration: `${layer * 3}s` }}></div>
              </motion.div>
            ))}

            {/* Core Glow */}
            <div className="absolute flex items-center justify-center">
              <div className="absolute w-24 h-24 bg-accent blur-3xl opacity-50"></div>
              <div className="absolute w-16 h-16 bg-accent blur-2xl opacity-70 animate-pulse"></div>
              <span className="relative font-mono text-accent text-sm font-bold">H13 HEPA</span>
            </div>

            {/* Floating Particles */}
            {Array.from({ length: 25 }).map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                initial={{ 
                  opacity: 0, 
                  x: (Math.random() - 0.5) * 400, 
                  y: 300 
                }}
                animate={{ 
                  opacity: [0, 1, 0], 
                  y: -300,
                  x: (Math.random() - 0.5) * 400
                }}
                transition={{ 
                  duration: 2 + Math.random() * 3, 
                  repeat: Infinity,
                  delay: Math.random() * 2
                }}
                className="absolute w-1.5 h-1.5 bg-accent rounded-full shadow-[0_0_8px_rgba(6,182,212,0.8)]"
              />
            ))}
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