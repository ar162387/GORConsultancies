import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About", href: "#about" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-primary/95 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        <a href="#home" className="flex items-center gap-2">
          <span className="font-heading text-2xl font-bold tracking-wider text-gradient-gold">
            GOR
          </span>
          <span className="font-heading text-sm font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-primary-foreground/80">
            Consultancies
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70 hover:text-secondary transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a href="#client-portal" className="btn-premium text-xs">
            Client Portal
          </a>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-primary-foreground"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="lg:hidden bg-primary/98 backdrop-blur-md border-t border-secondary/20 animate-fade-in">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-heading text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/80 hover:text-secondary transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <a href="#client-portal" onClick={() => setMobileOpen(false)} className="btn-premium text-xs text-center mt-2">
              Client Portal
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
