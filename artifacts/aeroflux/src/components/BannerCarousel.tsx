import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  {
    label: "New Launch",
    heading: "HEPA H14 Ultra Series",
    sub: "Zero-compromise filtration for pharmaceutical Grade A cleanrooms.",
    gradient: "from-[#0B1F4D] to-[#1E40AF]",
  },
  {
    label: "Certified",
    heading: "EN1822 & EN779 Certified",
    sub: "Full traceability. Batch-tested. Mission-critical ready.",
    gradient: "from-[#1E40AF] to-[#0891B2]",
  },
  {
    label: "Custom Engineering",
    heading: "Bespoke HVAC Solutions",
    sub: "From design brief to factory floor — complete air handling solutions.",
    gradient: "from-[#0B1F4D] to-[#1e3a8a]",
  },
  {
    label: "Cleanroom",
    heading: "ISO Class 5 Cleanroom Systems",
    sub: "Delivering laminar flow perfection for semiconductor and pharma.",
    gradient: "from-[#0c4a6e] to-[#0B1F4D]",
  },
];

export function BannerCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % banners.length);
  const prev = () => setCurrent((prev) => (prev - 1 + banners.length) % banners.length);

  return (
    <section className="relative w-full overflow-hidden">
      <div className="h-52 md:h-64 relative bg-primary">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
            className={`absolute inset-0 bg-gradient-to-r ${banners[current].gradient} flex items-center`}
          >
            <div className="container mx-auto px-4 md:px-6 grid grid-cols-2 gap-8 items-center h-full">
              <div className="flex flex-col items-start gap-4">
                <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full border border-white/30">
                  {banners[current].label}
                </span>
                <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                  {banners[current].heading}
                </h2>
                <p className="text-white/70 max-w-lg">
                  {banners[current].sub}
                </p>
                <button
                  data-testid={`btn-carousel-cta-${current}`}
                  className="px-6 py-2 rounded-full border border-white text-white hover:bg-white/10 transition-colors text-sm font-medium"
                >
                  Learn More
                </button>
              </div>
              <div className="hidden md:flex justify-end items-center opacity-80 h-full relative">
                <svg viewBox="0 0 200 200" className="w-48 h-48 absolute right-0">
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="2"
                    opacity="0.3"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "center" }}
                  />
                  <circle cx="100" cy="100" r="60" fill="none" stroke="#06B6D4" strokeWidth="1" opacity="0.2" />
                  <circle cx="100" cy="100" r="40" fill="none" stroke="#06B6D4" strokeWidth="1" opacity="0.2" />
                  <path
                    d="M100 20 L169.28 60 L169.28 140 L100 180 L30.72 140 L30.72 60 Z"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="1"
                    opacity="0.2"
                  />
                </svg>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={prev}
          data-testid="btn-carousel-prev"
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors z-10"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          data-testid="btn-carousel-next"
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors z-10"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              data-testid={`btn-carousel-dot-${idx}`}
              className={`h-1.5 rounded-full transition-all ${
                current === idx ? "w-6 bg-white" : "w-2 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}