import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { ArchWindow } from "@/components/stained-glass-window";

const SEA_IMAGE = "https://images.unsplash.com/photo-1767045570562-741bf80a9dc5";

const DETAILS = [
  { icon: MapPin, label: "Adresa", value: "Ul. Kamila Pamukovića 6, 22211 Vodice" },
  { icon: Phone, label: "Mobitel", value: "+385 98 219 869", href: "tel:+38598219869" },
  { icon: Phone, label: "Fiksni", value: "022 443 318", href: "tel:+38522443318" },
  { icon: Mail, label: "E-mail", value: "santamariavodice@yahoo.com", href: "mailto:santamariavodice@yahoo.com" },
  { icon: Clock, label: "Radno vrijeme", value: "Svaki dan 12:00 – 01:00" },
];

export function ContactSection() {
  return (
    <section id="kontakt" className="reveal-section relative w-full bg-charcoal-900 px-4 py-24 sm:px-6 md:py-32">
      <div data-reveal className="mx-auto mb-14 max-w-3xl text-center">
        <p className="text-label mb-4 text-gold-400">Kontakt</p>
        <h2 className="font-display text-3xl text-cream-100 sm:text-4xl md:text-5xl">Dođite na vrata galerije</h2>
        <p className="mt-5 text-cream-300 sm:text-lg">
          Na ulazu u Vodice iz smjera Zadra — rezervacije telefonom, mobitelom
          ili e-mailom.
        </p>
      </div>

      <div className="mx-auto grid max-w-5xl gap-8 sm:gap-10 md:grid-cols-2">
        <ArchWindow variant="ruby" shape="deep" contentClassName="justify-end">
          <h3 className="font-display mb-6 text-2xl text-cream-100">Podaci za rezervaciju</h3>
          <ul className="space-y-4">
            {DETAILS.map((d) => (
              <li key={d.label} className="flex items-start gap-3">
                <d.icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                <div className="text-sm leading-relaxed">
                  <p className="text-label text-[0.62rem] text-cream-500">{d.label}</p>
                  {d.href ? (
                    <a href={d.href} className="text-cream-100 transition-colors hover:text-gold-400">
                      {d.value}
                    </a>
                  ) : (
                    <p className="text-cream-100">{d.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <a
            href="tel:+38598219869"
            className="text-label mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-[var(--button-primary-fg)]"
            style={{ background: "var(--button-primary-bg)" }}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            Nazovite odmah
          </a>
        </ArchWindow>

        <ArchWindow
          variant="sapphire"
          shape="deep"
          image={{ src: SEA_IMAGE, alt: "Jedrenjaci uz obalu blizu Vodica" }}
          contentClassName="justify-end"
        >
          <p className="text-label mb-3 text-gold-400">Vodice, Šibensko-kninska županija</p>
          <p className="text-sm leading-relaxed text-cream-100/90">
            Kult mjesto prepoznatljivo po jedrenjaku u znaku i zidovima punim
            starina — teško ga je promašiti.
          </p>
        </ArchWindow>
      </div>
    </section>
  );
}
