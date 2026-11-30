import { Clock, MapPin } from "lucide-react";

import { WhatsAppLink } from "@/components/whatsapp-link";
import { site } from "@/lib/site";

/** Endereço, horário e atalho para o WhatsApp. */
export function ContactInfo() {
  return (
    <div className="flex flex-col items-start gap-6">
      <p className="text-white">
        Envie sua dúvida pelo formulário ou fale direto com a gente.
      </p>
      <address className="flex flex-col gap-2 text-white not-italic">
        <span className="flex items-center gap-2">
          <MapPin aria-hidden="true" className="size-5 shrink-0" />
          {site.address}
        </span>
        <span className="flex items-center gap-2">
          <Clock aria-hidden="true" className="size-5 shrink-0" />
          {site.hours}
        </span>
      </address>
      {/* Amarelo: o laranja padrão do botão quase some sobre o fundo roxo. */}
      <WhatsAppLink className="bg-sun text-foreground hover:bg-sun/85 focus-visible:border-white focus-visible:ring-white/70" />
    </div>
  );
}
