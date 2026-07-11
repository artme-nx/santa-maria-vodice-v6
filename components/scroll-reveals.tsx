"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Progressive-enhancement scroll reveal: every [data-reveal] element is
 * fully visible by default (no CSS opacity:0), so a visitor with slow or
 * blocked JS still sees the whole page. Where JS runs, gsap.from() plays a
 * one-time "light through glass" entrance — a soft rise + fade — the first
 * time each window panel crosses into view.
 */
export function ScrollReveals() {
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      targets.forEach((el) => {
        gsap.from(el, {
          // immediateRender: false is the load-bearing fix here — gsap.from()
          // defaults to applying its hidden "from" state the instant this
          // effect runs, regardless of ScrollTrigger. That means any element
          // below the fold would be invisible until scrolled to, and if the
          // trigger never fires (blocked JS, no scroll events dispatched,
          // an automated screenshot tool that renders full-page height
          // without emitting scroll events, etc.) it stays invisible
          // forever. With immediateRender:false the element keeps its
          // natural, visible CSS state until the trigger actually fires.
          immediateRender: false,
          autoAlpha: 0,
          y: 32,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
