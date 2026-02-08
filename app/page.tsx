import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { MarqueeBanner } from "@/components/marquee-banner";
import { Services } from "@/components/services";
import { Gallery } from "@/components/gallery";
import { BeforeAfter } from "@/components/before-after";
import { CtaSection } from "@/components/cta-section";
import { Testimonials } from "@/components/testimonials";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MarqueeBanner />
        <Services />
        <Gallery />
        <BeforeAfter />
        <CtaSection />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
