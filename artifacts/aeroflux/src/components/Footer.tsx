import { Filter, Linkedin, Twitter, Youtube } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "#products" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const products = [
  "Pre Filters",
  "Fine Filters",
  "HEPA Filters",
  "Pocket Filters",
  "Carbon Filters",
  "Dust Collectors",
];

export function Footer() {
  return (
    <footer className="bg-[#020B1A] text-white">
      <div className="h-16 bg-gradient-to-b from-[#0B1F4D] to-[#020B1A]"></div>
      
      <div className="container mx-auto px-4 md:px-6 pt-8 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                <Filter className="w-5 h-5 text-accent" />
              </div>
              <div className="flex items-center">
                <span className="text-xl font-bold tracking-tight">Aeroflux</span>
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse ml-2"></span>
              </div>
            </div>
            <p className="uppercase tracking-[0.15em] text-[0.65rem] text-white/30 mb-6">
              Precision. Purity. Performance.
            </p>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Engineering clean air for a better world. Precision HVAC and HEPA filtration systems for critical industrial environments.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                data-testid="link-social-linkedin"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-accent/20 border border-white/10 hover:border-accent/40 flex items-center justify-center transition-all duration-300 text-white/60 hover:text-[#0A66C2] hover:shadow-[0_0_10px_rgba(10,102,194,0.5)]"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                data-testid="link-social-twitter"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-accent/20 border border-white/10 hover:border-accent/40 flex items-center justify-center transition-all duration-300 text-white/60 hover:text-sky-400"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                data-testid="link-social-youtube"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-accent/20 border border-white/10 hover:border-accent/40 flex items-center justify-center transition-all duration-300 text-white/60 hover:text-red-500"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-5">Navigation</h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-accent transition-colors text-sm"
                    data-testid={`link-footer-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Updated */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-5">Stay Updated</h4>
            <div className="flex flex-col gap-3">
              <p className="text-white/60 text-sm">Subscribe to our newsletter for the latest updates.</p>
              <form className="flex flex-col gap-2 mt-2" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-accent/50 transition-colors w-full"
                  data-testid="input-newsletter-email"
                />
                <button 
                  type="submit"
                  className="bg-accent hover:bg-accent/90 text-white text-sm rounded-lg px-4 py-2 transition-colors font-medium w-full"
                  data-testid="btn-newsletter-subscribe"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-accent/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} Aeroflux Filters Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-white/20 text-xs font-medium tracking-wide uppercase">
            Engineering Clean Air for a Better World
          </p>
        </div>
      </div>
    </footer>
  );
}