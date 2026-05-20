import { motion } from "framer-motion";
import { 
  Wind, 
  Layers, 
  ShieldCheck, 
  BoxSelect, 
  Hexagon, 
  Factory, 
  PanelTop, 
  CircleDashed 
} from "lucide-react";

const products = [
  {
    name: "Pre Filters",
    subtitle: "G3-G4 Class | Primary dust removal",
    icon: Layers,
    description: "Designed to capture large particles, extending the life of secondary filters."
  },
  {
    name: "Fine Filters",
    subtitle: "M5-F9 Class | High efficiency",
    icon: Wind,
    description: "Multi-pocket and rigid designs for superior fine dust collection."
  },
  {
    name: "HEPA Filters",
    subtitle: "H13-U15 Class | 99.999% efficiency",
    icon: ShieldCheck,
    description: "Absolute filtration for critical cleanroom and healthcare environments."
  },
  {
    name: "Pocket Filters",
    subtitle: "High dust holding capacity",
    icon: BoxSelect,
    description: "Extended surface area for maximum airflow and low pressure drop."
  },
  {
    name: "Carbon Filters",
    subtitle: "Gas phase filtration",
    icon: Hexagon,
    description: "Activated carbon solutions for VOC and odor removal."
  },
  {
    name: "Dust Collectors",
    subtitle: "Industrial extraction",
    icon: Factory,
    description: "Heavy-duty cartridges for manufacturing and processing facilities."
  },
  {
    name: "Terminal Modules",
    subtitle: "Cleanroom ceiling systems",
    icon: PanelTop,
    description: "Integrated HEPA housings for laminar flow applications."
  },
  {
    name: "Circular Filters",
    subtitle: "Custom dimensions",
    icon: CircleDashed,
    description: "Specialized cylindrical designs for specific HVAC equipment."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  }
};

export function Products() {
  return (
    <section id="products" className="py-24 bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 mb-4 rounded-full bg-accent/10 text-accent text-sm font-semibold tracking-wider uppercase"
          >
            Our Portfolio
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-foreground mb-6"
          >
            Complete Filtration Solutions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-foreground/70"
          >
            Engineered for precision. Built for reliability. Our comprehensive range of filtration systems meets the most demanding industrial standards.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product, idx) => {
            const Icon = product.icon;
            return (
              <motion.div key={idx} variants={itemVariants} className="h-full">
                <div 
                  data-testid={`card-product-${idx}`}
                  className="relative group h-full rounded-2xl border border-border/60 bg-white/80 backdrop-blur-sm hover:border-accent/50 hover:shadow-[0_20px_60px_-15px_rgba(6,182,212,0.2)] hover:-translate-y-2 transition-all duration-500 overflow-hidden p-6 flex flex-col cursor-pointer"
                >
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/10 group-hover:from-primary/10 group-hover:to-accent/20 flex items-center justify-center mb-5 transition-all duration-300">
                    <Icon className="w-7 h-7 text-primary/70 group-hover:text-accent transition-colors duration-300" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-1">{product.name}</h3>
                  <p className="text-xs font-semibold text-accent/80 uppercase tracking-wider mb-3">{product.subtitle}</p>
                  <p className="text-foreground/55 text-sm leading-relaxed mt-auto">{product.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}