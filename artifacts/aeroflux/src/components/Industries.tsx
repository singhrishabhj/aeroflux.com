import { motion } from "framer-motion";
import { Pill, Hospital, Factory, DoorOpen, Building2, UtensilsCrossed, Server } from "lucide-react";

const industries = [
  { name: "Pharmaceutical", icon: Pill },
  { name: "Healthcare & Hospitals", icon: Hospital },
  { name: "Heavy Manufacturing", icon: Factory },
  { name: "ISO Clean Rooms", icon: DoorOpen },
  { name: "Commercial HVAC", icon: Building2 },
  { name: "Food & Beverage", icon: UtensilsCrossed },
  { name: "Data Centers", icon: Server },
];

export function Industries() {
  return (
    <section 
      id="industries" 
      className="py-24 bg-background relative border-y border-border/50"
      style={{ backgroundImage: 'radial-gradient(circle, rgba(6,182,212,0.08) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
    >
      {/* Decorative gradient */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-3 py-1 mb-4 rounded-full bg-secondary/10 text-secondary font-semibold text-sm tracking-wider uppercase"
            >
              Sectors We Serve
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold text-foreground bg-background inline-block pr-4"
            >
              Mission-Critical Environments
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-foreground/70 max-w-md md:text-right relative z-10 bg-background/50 backdrop-blur p-2 rounded"
          >
            We engineer bespoke filtration solutions for industries where air quality isn't just a requirement—it's the core of operations.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <div 
                  className="min-h-[150px] bg-white/70 backdrop-blur-sm border border-border/40 hover:border-accent/40 hover:shadow-[0_8px_30px_-8px_rgba(6,182,212,0.15)] transition-all duration-300 group cursor-pointer rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center text-center gap-4 relative overflow-hidden"
                  data-testid={`card-industry-${idx}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                  
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <motion.div whileHover={{ rotate: [-10, 10, 0] }}>
                      <Icon className="w-10 h-10 text-primary group-hover:text-accent transition-colors duration-300" strokeWidth={1.5} />
                    </motion.div>
                    <h3 className="font-semibold text-foreground group-hover:text-white transition-colors duration-300 text-sm">
                      {industry.name}
                    </h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
          
          {/* CTA Card to fill grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: industries.length * 0.05 }}
            className="col-span-2 md:col-span-1 lg:col-span-1"
          >
            <div 
              data-testid="card-industry-cta"
              className="min-h-[150px] bg-gradient-to-br from-accent to-[#0891B2] border-0 rounded-2xl transition-all duration-300 group cursor-pointer p-6 md:p-8 flex flex-col items-center justify-center text-center gap-2 relative overflow-hidden"
            >
              {/* Shimmer effect */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shimmer" />
              
              <span className="font-bold text-white text-lg group-hover:scale-105 transition-transform relative z-10">
                Custom Application?
              </span>
              <span className="text-white/80 text-sm mt-1 relative z-10">Consult an Engineer →</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}