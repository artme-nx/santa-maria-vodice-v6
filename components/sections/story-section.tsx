import { ArchWindow } from "@/components/stained-glass-window";

const GALLERY_IMAGE = "https://images.unsplash.com/photo-1714733340805-268e89cf861a";
const SHIP_IMAGE = "https://images.unsplash.com/photo-1767045570562-741bf80a9dc5";

export function StorySection() {
  return (
    <section id="prica" className="reveal-section relative w-full bg-charcoal-950 px-4 py-24 sm:px-6 md:py-32">
      <div data-reveal className="mx-auto mb-14 max-w-3xl text-center">
        <p className="text-label mb-4 text-gold-400">Priča</p>
        <h2 className="font-display text-3xl text-cream-100 sm:text-4xl md:text-5xl">
          Gastro-galerija, ne samo restoran
        </h2>
        <p className="mt-5 text-balance text-cream-300 sm:text-lg">
          Santa Maria je nastala kao spoj putovanja, umjetnosti i kuhinje —
          restoran u kojem se između stolova čuvaju slike, brodske starine i
          suveniri desetljeća skupljani sa svih strana svijeta.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 sm:gap-10 md:grid-cols-3">
        <ArchWindow variant="ruby" className="md:mt-0">
          <p className="text-label mb-3 text-gold-400">01 — Umjetnik i putnik</p>
          <h3 className="font-display mb-3 text-2xl text-cream-100">Šime Pelajić-Brunac</h3>
          <p className="text-sm leading-relaxed text-cream-300">
            Restoran je osnovao umjetnik i ugostitelj Šime Pelajić-Brunac, čija
            su putovanja svijetom oblikovala zbirku koja danas prekriva svaki
            zid — od poslovnih kartica i razglednica do rijetkih starina i
            umjetnina.
          </p>
        </ArchWindow>

        <ArchWindow variant="amber" image={{ src: GALLERY_IMAGE, alt: "Topao, eklektičan interijer prepun starina i umjetnina" }} className="md:mt-10">
          <p className="text-label mb-3 text-gold-400">02 — Muzej za stolom</p>
          <h3 className="font-display mb-3 text-2xl text-cream-100">Zidovi koje ne možeš obići u jednom posjetu</h3>
          <p className="text-sm leading-relaxed text-cream-100/90">
            Kult mjesto u Vodicama već desetljećima — institucija u kojoj gost
            rijetko ostaje ravnodušan, koliko god se puta vratio.
          </p>
        </ArchWindow>

        <ArchWindow variant="sapphire" image={{ src: SHIP_IMAGE, alt: "Jedrenjaci na ulazu u Vodice" }} className="md:mt-0">
          <p className="text-label mb-3 text-gold-400">03 — Tri kuhinje, jedan stol</p>
          <h3 className="font-display mb-3 text-2xl text-cream-100">Dalmacija susreće Meksiko i Italiju</h3>
          <p className="text-sm leading-relaxed text-cream-100/90">
            Meksičko-dalmatinsko-talijanska fuzija: od steakova i paelle do
            domaće pizze — jelovnik jednako raznolik kao i zidovi oko njega.
          </p>
        </ArchWindow>
      </div>
    </section>
  );
}
