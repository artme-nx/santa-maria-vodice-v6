"use client";

import * as React from "react";
import { Menu, X, Phone } from "lucide-react";
import { ShipMark } from "@/components/ship-mark";

const NAV_LINKS = [
  { href: "#prica", label: "Priča" },
  { href: "#meni", label: "Meni" },
  { href: "#interijer", label: "Interijer" },
  { href: "#kontakt", label: "Kontakt" },
];

const PHONE_DISPLAY = "+385 98 219 869";
const PHONE_HREF = "tel:+38598219869";

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    // IMPORTANT: the mobile nav overlay below is a SIBLING of <header>, not
    // a child. <header> gets backdrop-blur once scrolled, and backdrop-filter
    // creates a new containing block — any position:fixed descendant would
    // get trapped inside the header's own (small) box instead of covering
    // the viewport. Keeping the nav outside <header> avoids that entirely.
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-(--duration-base) ${
          scrolled ? "bg-charcoal-950/85 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 md:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <ShipMark className="h-8 w-8 text-cream-100" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg tracking-[var(--tracking-display)] text-cream-100">
                Santa Maria
              </span>
              <span className="text-label text-[0.6rem] text-gold-400">Gusto &amp; Gallery</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-label text-cream-300 transition-colors duration-(--duration-micro) hover:text-gold-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PHONE_HREF}
              className="text-label hidden items-center gap-2 rounded-full border border-charcoal-700 px-4 py-2.5 text-cream-100 transition-colors duration-(--duration-micro) hover:border-gold-400 hover:text-gold-400 sm:flex"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden />
              {PHONE_DISPLAY}
            </a>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Zatvori izbornik" : "Otvori izbornik"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border border-charcoal-700 text-cream-100 md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mobile-nav"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col bg-charcoal-950 transition-opacity duration-(--duration-base) md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {/* The real <header> button above (z-50) doubles as open/close
            control and stays visible on top of this overlay (z-40), so we
            don't repeat a second logo/close row here — just clear its
            height and center the links in what's left. */}
        <div className="flex flex-1 flex-col items-center justify-center gap-8 pt-20">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-display text-3xl text-cream-100 transition-colors duration-(--duration-micro) hover:text-gold-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PHONE_HREF}
            onClick={() => setMenuOpen(false)}
            className="text-label mt-4 flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-charcoal-950"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            {PHONE_DISPLAY}
          </a>
        </div>
      </nav>
    </>
  );
}
