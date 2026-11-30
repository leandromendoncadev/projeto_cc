import { Bone, Cat, Dog, PawPrint } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/whatsapp-link";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="bg-sun">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-4xl font-bold tracking-tight text-balance md:text-5xl">
            Carinho e cuidado para o seu melhor amigo
          </h1>
          <p className="text-lg text-foreground">
            Banho, tosa, veterinário e tudo o que o seu pet precisa, em um só
            lugar.
          </p>
          <div className="flex flex-wrap gap-3">
            {/* Foco escuro: o anel laranja padrão some sobre o amarelo. */}
            <WhatsAppLink className="focus-visible:border-foreground focus-visible:ring-foreground/60" />
            <a
              href="#servicos"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full bg-card px-6 text-base focus-visible:border-foreground focus-visible:ring-foreground/60",
              )}
            >
              Ver serviços
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-full bg-card"
        >
          <Dog className="size-40 text-primary" strokeWidth={1.25} />
          <Cat className="absolute right-8 bottom-12 size-20 text-grape" />
          <PawPrint className="absolute top-10 left-10 size-12 -rotate-12 text-turquoise" />
          <Bone className="absolute top-16 right-12 size-10 rotate-12 text-primary" />
        </div>
      </div>
    </section>
  );
}
