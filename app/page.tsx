import { Contact } from "@/components/contact/contact";
import { Hero } from "@/components/hero";
import { Highlights } from "@/components/highlights";
import { Services } from "@/components/services";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Testimonials } from "@/components/testimonials/testimonials";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Services />
        <Highlights />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
