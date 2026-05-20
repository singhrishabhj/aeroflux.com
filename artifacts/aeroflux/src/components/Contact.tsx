import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <section ref={ref} id="contact" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-3 py-1 mb-4 rounded-full bg-accent/10 text-accent text-sm font-semibold tracking-wider uppercase">
            Get In Touch
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Start Your Project
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Tell us about your filtration requirement and our engineers will respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* WhatsApp */}
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 transition-all duration-300 group"
              data-testid="link-whatsapp"
            >
              <div className="w-12 h-12 rounded-xl bg-[#25D366]/20 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-6 h-6 text-[#25D366]" />
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">WhatsApp Us</p>
                <p className="text-foreground/60 text-xs mt-0.5">Quick response guaranteed</p>
              </div>
            </a>

            {[
              { icon: Mail, label: "Email", value: "info@aeroflux.in", href: "mailto:info@aeroflux.in" },
              { icon: Phone, label: "Phone", value: "+91 99999 99999", href: "tel:+919999999999" },
              { icon: MapPin, label: "Address", value: "Mumbai, Maharashtra, India", href: null },
            ].map((item, i) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border hover:border-accent/30 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50 uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-foreground font-medium text-sm">{item.value}</p>
                  </div>
                </div>
              );
              return item.href ? (
                <a key={i} href={item.href} data-testid={`link-${item.label.toLowerCase()}`}>{content}</a>
              ) : (
                <div key={i}>{content}</div>
              );
            })}

            {/* Map placeholder */}
            <div className="rounded-2xl bg-muted border border-border h-40 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/10" />
              <div className="relative text-center">
                <MapPin className="w-8 h-8 text-accent mx-auto mb-2 opacity-60" />
                <p className="text-foreground/40 text-sm font-medium">Mumbai, India</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-3xl bg-card border border-border backdrop-blur-sm"
              data-testid="form-contact"
            >
              <div className="grid md:grid-cols-2 gap-5 mb-5">
                {[
                  { id: "name", label: "Full Name", placeholder: "John Smith" },
                  { id: "company", label: "Company", placeholder: "Your Company Ltd." },
                  { id: "email", label: "Email Address", placeholder: "john@company.com", type: "email" },
                  { id: "phone", label: "Phone Number", placeholder: "+91 99999 99999", type: "tel" },
                ].map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} className="block text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-2">
                      {field.label}
                    </label>
                    <input
                      id={field.id}
                      name={field.id}
                      type={field.type || "text"}
                      placeholder={field.placeholder}
                      data-testid={`input-${field.id}`}
                      className="w-full h-12 px-4 rounded-xl bg-background border border-border text-foreground placeholder:text-foreground/30 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all"
                    />
                  </div>
                ))}
              </div>
              <div className="mb-5">
                <label htmlFor="message" className="block text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Describe your filtration requirements, industry, and application..."
                  data-testid="input-message"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-foreground placeholder:text-foreground/30 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all resize-none"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                data-testid="button-submit"
                className="w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-base shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
              >
                {submitted ? (
                  "Message Sent — We'll be in touch shortly"
                ) : (
                  <span className="flex items-center gap-2">
                    Send Message <Send className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
