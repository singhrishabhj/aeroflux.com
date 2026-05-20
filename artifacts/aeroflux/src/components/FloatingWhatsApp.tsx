import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <motion.div 
      initial={{ scale: 0, opacity: 0 }} 
      animate={{ scale: 1, opacity: 1 }} 
      transition={{ delay: 2, type: 'spring' }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="group relative">
        <div className="absolute -inset-1 rounded-full bg-[#25D366] animate-ping opacity-40"></div>
        <motion.a 
          href="https://wa.me/919999999999" 
          target="_blank" 
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          className="relative flex w-14 h-14 bg-[#25D366] rounded-full items-center justify-center shadow-lg cursor-pointer"
          data-testid="btn-whatsapp"
        >
          <MessageCircle className="w-7 h-7 text-white" />
        </motion.a>
        <div className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-foreground text-background text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat with us
        </div>
      </div>
    </motion.div>
  );
}