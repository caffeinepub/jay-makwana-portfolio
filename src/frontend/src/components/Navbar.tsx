import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      data-ocid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glassmorphic shadow-elevated border-b border-primary/10"
          : "bg-transparent"
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("#hero")}
          className="flex items-center gap-2.5 group"
          data-ocid="nav-logo"
        >
          <div className="w-9 h-9 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center neon-glow-gold group-hover:scale-105 transition-smooth">
            <span className="font-display font-bold text-primary text-sm tracking-wider">
              JM
            </span>
          </div>
          <span className="font-display font-semibold text-foreground tracking-wide hidden sm:block">
            Jay Makwana
          </span>
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 rounded-md text-sm font-body text-muted-foreground hover:text-primary transition-smooth hover:bg-primary/10 relative group"
                data-ocid={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
                <span className="absolute bottom-1 left-4 right-4 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          type="button"
          onClick={() => handleNavClick("#contact")}
          className="hidden md:flex items-center gap-2 px-5 py-2 rounded-lg border border-primary/50 text-primary text-sm font-body font-medium hover:bg-primary/10 neon-glow-gold transition-smooth"
          data-ocid="nav-cta"
        >
          Hire Me
        </button>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-md hover:bg-primary/10 transition-smooth"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          data-ocid="nav-mobile-toggle"
        >
          <span
            className={`block w-5 h-px bg-foreground transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[5px]" : ""}`}
          />
          <span
            className={`block w-5 h-px bg-foreground transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-5 h-px bg-foreground transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[5px]" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        ref={menuRef}
        className={`md:hidden glassmorphic border-t border-primary/10 overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
        data-ocid="nav-mobile-menu"
      >
        <ul className="flex flex-col py-3 px-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="w-full text-left py-3 text-muted-foreground hover:text-primary transition-smooth text-sm font-body border-b border-border/40 last:border-0"
                data-ocid={`nav-mobile-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-3">
            <button
              type="button"
              onClick={() => handleNavClick("#contact")}
              className="w-full text-center py-2.5 rounded-lg border border-primary/50 text-primary text-sm font-medium hover:bg-primary/10 neon-glow-gold transition-smooth"
            >
              Hire Me
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
