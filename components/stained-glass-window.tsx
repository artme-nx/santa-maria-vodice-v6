"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type GlassVariant = "ruby" | "amber" | "sapphire" | "verdigris" | "mixed";

const PALETTES: Record<GlassVariant, string[]> = {
  ruby: [
    "var(--primitive-color-ruby-700)",
    "var(--primitive-color-ruby-500)",
    "var(--primitive-color-amber-700)",
    "var(--primitive-color-ruby-900)",
    "var(--primitive-color-ruby-300)",
  ],
  amber: [
    "var(--primitive-color-amber-700)",
    "var(--primitive-color-amber-500)",
    "var(--primitive-color-ruby-700)",
    "var(--primitive-color-amber-900)",
    "var(--primitive-color-amber-300)",
  ],
  sapphire: [
    "var(--primitive-color-sapphire-700)",
    "var(--primitive-color-sapphire-500)",
    "var(--primitive-color-verdigris-700)",
    "var(--primitive-color-sapphire-900)",
    "var(--primitive-color-sapphire-300)",
  ],
  verdigris: [
    "var(--primitive-color-verdigris-700)",
    "var(--primitive-color-verdigris-500)",
    "var(--primitive-color-sapphire-700)",
    "var(--primitive-color-verdigris-900)",
    "var(--primitive-color-verdigris-300)",
  ],
  mixed: [
    "var(--primitive-color-ruby-500)",
    "var(--primitive-color-amber-500)",
    "var(--primitive-color-sapphire-500)",
    "var(--primitive-color-verdigris-500)",
    "var(--primitive-color-amber-300)",
  ],
};

const LEAD = "var(--gold-lead)";

/** Fan cap (top of the arch) + a pane grid (the arch body), drawn once and
 *  reused for every lancet window on the page — this is the "colorful
 *  stained-glass-style geometric panel divider" motif called for by the
 *  archetype: leaded gold lines separating jewel-tone color segments. */
function ArchPanes({ palette }: { palette: string[] }) {
  const fan = [
    { d: "M50,34 L2,34 L26,4 Z", fill: palette[0] },
    { d: "M50,34 L26,4 L50,0 Z", fill: palette[1] },
    { d: "M50,34 L50,0 L74,4 Z", fill: palette[2] },
    { d: "M50,34 L74,4 L98,34 Z", fill: palette[3] },
  ];
  const rows = [34, 60, 86, 112, 150];
  const cells: { d: string; fill: string }[] = [];
  for (let r = 0; r < rows.length - 1; r++) {
    const y0 = rows[r];
    const y1 = rows[r + 1];
    cells.push({
      d: `M0,${y0} L50,${y0} L50,${y1} L0,${y1} Z`,
      fill: palette[(r * 2) % palette.length],
    });
    cells.push({
      d: `M50,${y0} L100,${y0} L100,${y1} L50,${y1} Z`,
      fill: palette[(r * 2 + 1) % palette.length],
    });
  }

  return (
    <>
      <g style={{ mixBlendMode: "hard-light" }} opacity={0.62}>
        {fan.map((p, i) => (
          <path key={`fan-${i}`} d={p.d} fill={p.fill} />
        ))}
        {cells.map((p, i) => (
          <path key={`cell-${i}`} d={p.d} fill={p.fill} />
        ))}
      </g>
      <g fill="none" stroke={LEAD} strokeWidth={1.1} strokeLinejoin="round" opacity={0.85}>
        {fan.map((p, i) => (
          <path key={`fan-line-${i}`} d={p.d} />
        ))}
        {cells.map((p, i) => (
          <path key={`cell-line-${i}`} d={p.d} />
        ))}
      </g>
    </>
  );
}

export function ArchWindow({
  variant = "ruby",
  shape = "panel",
  image,
  className,
  contentClassName,
  children,
}: {
  variant?: GlassVariant;
  shape?: "panel" | "shallow" | "deep";
  image?: { src: string; alt: string };
  className?: string;
  contentClassName?: string;
  children?: React.ReactNode;
}) {
  const palette = PALETTES[variant];
  const archClass =
    shape === "shallow" ? "arch-panel--shallow" : shape === "deep" ? "arch-panel--deep" : "arch-panel";
  // The arch cap is a curved border-radius clip with no fixed pixel height
  // (it's a % of this panel's own auto height), so content that starts too
  // close to the top gets its corners cut off by the curve. A generous,
  // shape-matched top padding keeps every heading below the curve no
  // matter how tall a given panel ends up being.
  const capClearance =
    shape === "shallow" ? "pt-12 sm:pt-14" : shape === "deep" ? "pt-28 sm:pt-32" : "pt-20 sm:pt-24";

  return (
    <div data-reveal className={cn("group/window relative w-full", className)}>
      {/* Stone frame */}
      <div className={cn(archClass, "relative isolate overflow-hidden bg-charcoal-900 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.65)]")}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-700 ease-(--ease-glass) group-hover/window:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-charcoal-950" />
        )}

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 150"
          preserveAspectRatio="none"
          aria-hidden
        >
          <ArchPanes palette={palette} />
        </svg>

        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-charcoal-950/15 to-charcoal-950/45" />

        <div
          className={cn(
            "relative z-10 flex h-full flex-col justify-end p-6 sm:p-8",
            capClearance,
            contentClassName
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** Circular rose window used once, in the hero — concentric ring +
 *  radiating wedge tracery, the cathedral counterpart to the lancet
 *  ArchWindow panels used everywhere else on the page. */
export const RoseWindow = React.forwardRef<SVGSVGElement, { variant?: GlassVariant; className?: string }>(
  function RoseWindow({ variant = "mixed", className }, ref) {
  const palette = PALETTES[variant];
  const wedges = Array.from({ length: 12 }, (_, i) => {
    const a0 = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 1) / 12) * Math.PI * 2 - Math.PI / 2;
    const inner = 16;
    const outer = 48;
    const x0 = 50 + inner * Math.cos(a0);
    const y0 = 50 + inner * Math.sin(a0);
    const x1 = 50 + outer * Math.cos(a0);
    const y1 = 50 + outer * Math.sin(a0);
    const x2 = 50 + outer * Math.cos(a1);
    const y2 = 50 + outer * Math.sin(a1);
    const x3 = 50 + inner * Math.cos(a1);
    const y3 = 50 + inner * Math.sin(a1);
    return {
      d: `M${x0.toFixed(2)},${y0.toFixed(2)} L${x1.toFixed(2)},${y1.toFixed(2)} A48,48 0 0 1 ${x2.toFixed(2)},${y2.toFixed(2)} L${x3.toFixed(2)},${y3.toFixed(2)} A16,16 0 0 0 ${x0.toFixed(2)},${y0.toFixed(2)} Z`,
      fill: palette[i % palette.length],
    };
  });

  return (
    <svg
      ref={ref}
      viewBox="0 0 100 100"
      className={cn("rose-panel", className)}
      aria-hidden
    >
      <circle cx="50" cy="50" r="49" fill="var(--primitive-color-charcoal-900)" />
      <g style={{ mixBlendMode: "screen" }} opacity={0.55}>
        {wedges.map((w, i) => (
          <path key={i} d={w.d} fill={w.fill} />
        ))}
      </g>
      <circle cx="50" cy="50" r="16" fill={palette[4]} opacity={0.5} style={{ mixBlendMode: "screen" }} />
      <g fill="none" stroke={LEAD} strokeWidth={0.9} opacity={0.9}>
        {wedges.map((w, i) => (
          <path key={`l-${i}`} d={w.d} />
        ))}
        <circle cx="50" cy="50" r="16" />
        <circle cx="50" cy="50" r="48" />
        <circle cx="50" cy="50" r="49.5" strokeWidth={1.6} />
      </g>
    </svg>
  );
});
