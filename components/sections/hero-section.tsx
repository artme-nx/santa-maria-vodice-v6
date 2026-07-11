"use client";

import * as React from "react";
import gsap from "gsap";
import { RoseWindow } from "@/components/stained-glass-window";

const HERO_IMAGE = "https://images.unsplash.com/photo-1767510533362-4d5dbdaaf8c7";

export function HeroSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const roseRef = React.useRef<SVGSVGElement | null>(null);

  React.useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Progressive enhancement: content is visible by default in the DOM/CSS;
        // gsap.from() only animates the *entrance*, so slow/blocked JS never
        // leaves the hero blank (see reveal-opacity-zero-fragility note).
        gsap.from("[data-hero-in]", {
          autoAlpha: 0,
          y: 22,
          duration: 1,
          ease: "power3.out",
          stagger: 0.09,
          delay: 0.15,
        });

        gsap.from(roseRef.current, {
          autoAlpha: 0,
          scale: 0.86,
          rotate: -8,
          duration: 1.4,
          ease: "power2.out",
        });

        gsap.to(roseRef.current, {
          rotate: 10,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }, sectionRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-charcoal-950 pt-24 pb-16"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={HERO_IMAGE}
        alt="Toplo, prigušeno svjetlo u interijeru restorana Santa Maria"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-[image:var(--hero-scrim)]" />

      <RoseWindow
        ref={roseRef}
        variant="mixed"
        className="pointer-events-none absolute left-1/2 top-[8%] w-[130vw] max-w-none -translate-x-1/2 opacity-80 sm:w-[85vw] md:top-[2%] md:w-[62vw] lg:w-[46vw]"
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <p data-hero-in className="text-label mb-6 text-gold-400">
          Vodice · Gastro-galerija otvorena od 1996.
        </p>
        <h1
          data-hero-in
          className="font-display text-[length:var(--hero-title-size)] leading-[var(--hero-title-leading)] text-cream-100"
        >
          Santa Maria
        </h1>
        <p data-hero-in className="font-display mt-3 text-xl italic text-gold-400 sm:text-2xl">
          Gusto &amp; Gallery
        </p>
        <p data-hero-in className="mt-6 max-w-xl text-balance text-base leading-relaxed text-cream-300 sm:text-lg">
          Zidovi prekriveni umjetninama, brodskim starinama i uspomenama s putovanja
          — a na stolu meksičko-dalmatinsko-talijanska kuhinja. Restoran koji se
          ne da razgledati u jednom posjetu.
        </p>
        <div data-hero-in className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#meni"
            className="text-label rounded-full px-7 py-3.5 text-[var(--button-primary-fg)] transition-colors duration-(--duration-micro)"
            style={{ background: "var(--button-primary-bg)" }}
          >
            Pogledaj meni
          </a>
          <a
            href="#kontakt"
            className="text-label rounded-full border border-charcoal-700 px-7 py-3.5 text-cream-100 transition-colors duration-(--duration-micro) hover:border-gold-400 hover:text-gold-400"
          >
            Rezervacija &amp; kontakt
          </a>
        </div>
      </div>

      <div
        data-hero-in
        className="text-label absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-1 border-t border-charcoal-800 px-4 py-4 text-center text-cream-500 sm:flex-row sm:justify-between sm:px-8"
      >
        <span>Ul. Kamila Pamukovića 6, 22211 Vodice</span>
        <span>Radno vrijeme 12–01h</span>
      </div>
    </section>
  );
}
