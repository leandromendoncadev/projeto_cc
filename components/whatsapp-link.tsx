import { MessageCircle } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function WhatsAppLink({ className }: { className?: string }) {
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ size: "lg" }),
        "h-12 rounded-full px-6 text-base",
        className,
      )}
    >
      <MessageCircle aria-hidden="true" />
      Agendar pelo WhatsApp
    </a>
  );
}
