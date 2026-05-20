import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, Briefcase, Users, Cpu, Clock } from "lucide-react";

const stats = [
  { value: 15, suffix: "+", label: "Years Experience", icon: Calendar },
  { value: 1000, suffix: "+", label: "Projects Delivered", icon: Briefcase },
  { value: 500, suffix: "+", label: "Happy Clients", icon: Users },
  { value: 50, suffix: "+", label: "Expert Engineers", icon: Cpu },
  { value: 24, suffix: "/7", label: "Technical Support", icon: Clock },
];

function Counter({ from = 0, to, suffix = "", duration = 2 }: { from?: number, to: number, suffix?: string, duration?: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (inView) {
      let startTime: number | null = null;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        // Easing function (easeOutExpo)
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(Math.floor(easeOut * (to - from) + from));
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
}

export function Stats() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#060f2a] via-[#0B1F4D] to-[#060f2a] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className={`flex flex-col items-center text-center ${idx !== stats.length - 1 ? 'lg:border-r lg:border-white/10' : ''}`}
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 border border-accent/20">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <div 
                  className="text-5xl md:text-6xl font-bold font-sans text-white mb-2"
                  style={{ textShadow: '0 0 30px rgba(6,182,212,0.5)' }}
                >
                  <Counter to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-accent/80 text-xs uppercase tracking-[0.2em] font-semibold mt-2">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}