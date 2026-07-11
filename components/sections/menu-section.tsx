import { ArchWindow, type GlassVariant } from "@/components/stained-glass-window";

const STEAK_IMAGE = "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659";
const PIZZA_IMAGE = "https://images.unsplash.com/photo-1614442316719-1e38c661c29c";
const PAELLA_IMAGE = "https://images.unsplash.com/photo-1763647738062-d83e44328a6f";

type MenuGroup = {
  no: string;
  title: string;
  note: string;
  variant: GlassVariant;
  image: { src: string; alt: string };
  items: string[];
};

const MENU: MenuGroup[] = [
  {
    no: "I",
    title: "Specijaliteti",
    note: "kuća preporučuje",
    variant: "ruby",
    image: { src: PAELLA_IMAGE, alt: "Paella u restoranu Santa Maria" },
    items: ['Tortila "Santa Maria"', "Paella", "Chilli con carne", "Pasta Negro", "Risoto Negro", "Tacos", "Buritos"],
  },
  {
    no: "II",
    title: "Pizza",
    note: "iz krušne peći",
    variant: "amber",
    image: { src: PIZZA_IMAGE, alt: "Pizza iz restorana Santa Maria" },
    items: ["Margharita", "El Paso", "Pueblo Mio", "Tuna Rey", "Mexicana", "Pizza Kruh"],
  },
  {
    no: "III",
    title: "Steakovi 300g",
    note: "s roštilja",
    variant: "verdigris",
    image: { src: STEAK_IMAGE, alt: "Steak 300g u restoranu Santa Maria" },
    items: [
      "Pancho Willa",
      "Emiliano Zapata",
      "Acapulco",
      "Colombo",
      "Tex-Mex Rampsteak",
      "Rumpsteak Gaucho",
      "Carne Buena",
      "Polo",
    ],
  },
];

export function MenuSection() {
  return (
    <section id="meni" className="reveal-section relative w-full bg-charcoal-900 px-4 py-24 sm:px-6 md:py-32">
      <div data-reveal className="mx-auto mb-14 max-w-3xl text-center">
        <p className="text-label mb-4 text-gold-400">Meni</p>
        <h2 className="font-display text-3xl text-cream-100 sm:text-4xl md:text-5xl">
          Tri prozora, tri kuhinje
        </h2>
        <p className="mt-5 text-cream-300 sm:text-lg">
          Izbor specijaliteta, pizze iz krušne peći i steakova od 300g —
          generozne porcije, kako i priliči kultnom mjestu.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 sm:gap-10 md:grid-cols-3">
        {MENU.map((group) => (
          <ArchWindow
            key={group.title}
            variant={group.variant}
            shape="deep"
            image={group.image}
          >
            <p className="text-label mb-3 text-gold-400">
              {group.no} — {group.note}
            </p>
            <div>
              <h3 className="font-display mb-4 text-2xl text-cream-100">{group.title}</h3>
              <ul className="space-y-0">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-t border-gold-400/25 py-2.5 text-sm text-cream-100/95 first:border-t-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ArchWindow>
        ))}
      </div>

      <p className="mx-auto mt-10 max-w-2xl text-center text-xs text-cream-500">
        Cijene i sastojci dostupni na upit u restoranu — jelovnik se mijenja s
        ponudom dana.
      </p>
    </section>
  );
}
