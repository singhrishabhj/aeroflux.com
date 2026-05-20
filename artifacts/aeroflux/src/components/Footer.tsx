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
    <footer className="bg-[#060f2a] text-white border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                <Filter className="w-5 h-5 text-accent" />
              </div>
              <span className="text-xl font-bold tracking-tight">Aeroflux</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Engineering clean air for a better world. Precision HVAC and HEPA filtration systems for critical industrial environments.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
                { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    data-testid={`link-social-${s.label.toLowerCase()}`}
                    className="w-9 h-9 rounded-lg bg-white/5 hover:bg-accent/20 border border-white/10 hover:border-accent/40 flex items-center justify-center transition-all duration-300"
                  >
                    <Icon className="w-4 h-4 text-white/60 hover:text-accent" />
                  </a>
                );
              })}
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

          {/* Products */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-5">Products</h4>
            <ul className="flex flex-col gap-3">
              {products.map((p) => (
                <li key={p}>
                  <a
                    href="#products"
                    className="text-white/60 hover:text-accent transition-colors text-sm"
                  >
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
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
