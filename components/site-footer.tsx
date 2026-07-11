import { ShipMark } from "@/components/ship-mark";

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-charcoal-800 bg-charcoal-950 px-4 py-10 sm:px-6 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div className="flex items-center gap-2.5">
          <ShipMark className="h-7 w-7 text-cream-100" />
          <div className="leading-tight">
            <p className="font-display text-base text-cream-100">Santa Maria — Gusto &amp; Gallery</p>
            <p className="text-label text-[0.6rem] text-cream-500">Ul. Kamila Pamukovića 6, 22211 Vodice</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-cream-500">
          <a href="tel:+38598219869" className="transition-colors hover:text-gold-400">
            +385 98 219 869
          </a>
          <a
            href="https://www.facebook.com/SANTA.MARIA.VODICE/"
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-gold-400"
          >
            Facebook
          </a>
          <a
            href="https://www.instagram.com/santamariavodice/"
            target="_blank"
            rel="noreferrer noopener"
            className="transition-colors hover:text-gold-400"
          >
            Instagram
          </a>
        </div>

        <p className="text-label text-[0.6rem] text-cream-500">© {new Date().getFullYear()} Santa Maria, Vodice</p>
      </div>
    </footer>
  );
}
