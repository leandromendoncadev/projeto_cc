import { Clock, MapPin } from "lucide-react";

import { WhatsAppLink } from "@/components/whatsapp-link";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section id="contato" className="bg-secondary py-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          Vamos cuidar do seu pet?
        </h2>
        <address className="flex flex-col gap-2 text-muted-foreground not-italic">
          <span className="flex items-center justify-center gap-2">
            <MapPin aria-hidden="true" className="size-5 shrink-0" />
            {site.address}
          </span>
          <span className="flex items-center justify-center gap-2">
            <Clock aria-hidden="true" className="size-5 shrink-0" />
            {site.hours}
          </span>
        </address>
        <WhatsAppLink />
      </div>
    </section>
  );
}
