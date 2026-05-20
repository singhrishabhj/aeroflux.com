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
import { Card, CardContent } from "@/components/ui/card";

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
    <section id="products" className="py-24 bg-section relative overflow-hidden">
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
                <Card className="h-full bg-card border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(6,182,212,0.15)] group hover:-translate-y-1">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-lg bg-primary/5 group-hover:bg-accent/10 flex items-center justify-center mb-6 transition-colors">
                      <Icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                    <p className="text-sm font-medium text-accent mb-3">{product.subtitle}</p>
                    <p className="text-foreground/60 text-sm mt-auto leading-relaxed">{product.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
