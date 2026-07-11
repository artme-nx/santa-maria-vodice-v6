const TILES = [
  { src: "https://images.unsplash.com/photo-1775626822315-10b54337033b", alt: "Interijer restorana Santa Maria, prigušeno svjetlo" },
  { src: "https://images.unsplash.com/photo-1723883077281-85d8c2d4e5fc", alt: "Brodska zvona i pomorske starine na zidu" },
  { src: "https://images.unsplash.com/photo-1636405189493-181ecf851006", alt: "Topao kutak konobe s drvenim namještajem" },
  { src: "https://images.unsplash.com/photo-1590234229790-b210b3dcd422", alt: "Pizza iz krušne peći, Santa Maria" },
  { src: "https://images.unsplash.com/photo-1568376794508-ae52c6ab3929", alt: "Steak s roštilja na tanjuru" },
  { src: "https://images.unsplash.com/photo-1607018244619-dab6235709dd", alt: "Priprema pizze u kuhinji" },
];

export function GallerySection() {
  return (
    <section id="interijer" className="reveal-section relative w-full bg-charcoal-950 px-4 py-24 sm:px-6 md:py-32">
      <div data-reveal className="mx-auto mb-12 max-w-3xl text-center">
        <p className="text-label mb-4 text-gold-400">Interijer</p>
        <h2 className="font-display text-3xl text-cream-100 sm:text-4xl md:text-5xl">Zidovi pamte</h2>
        <p className="mt-5 text-cream-300 sm:text-lg">
          Svaki kutak nosi svoju priču — mozaik uspomena posložen kao stakleni
          prozor, okno po okno.
        </p>
      </div>

      {/* One wide tracery window whose "panes" are photographs instead of
          colored glass — the leaded gold grid lines are real gaps between
          image tiles, continuing the same window motif at gallery scale. */}
      <div
        data-reveal
        className="arch-panel--shallow mx-auto max-w-5xl overflow-hidden bg-gold-400/70 p-[2px] shadow-[0_20px_60px_-25px_rgba(0,0,0,0.7)] sm:p-[3px]"
      >
        <div className="grid grid-cols-2 gap-[2px] sm:grid-cols-3 sm:gap-[3px]">
          {TILES.map((tile) => (
            <div key={tile.src} className="relative aspect-[4/5] overflow-hidden bg-charcoal-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tile.src}
                alt={tile.alt}
                className="h-full w-full object-cover transition-transform duration-700 ease-(--ease-glass) hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/50 via-transparent to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
