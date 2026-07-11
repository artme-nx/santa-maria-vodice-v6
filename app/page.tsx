import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollReveals } from "@/components/scroll-reveals";
import { HeroSection } from "@/components/sections/hero-section";
import { StorySection } from "@/components/sections/story-section";
import { MenuSection } from "@/components/sections/menu-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="w-full">
        <HeroSection />
        <StorySection />
        <MenuSection />
        <GallerySection />
        <ContactSection />
      </main>
      <SiteFooter />
      <ScrollReveals />
    </>
  );
}
