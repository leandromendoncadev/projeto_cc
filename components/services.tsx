import { Bath, House, ShoppingBag, Stethoscope } from "lucide-react";

import { cn } from "@/lib/utils";

const services = [
  {
    icon: Bath,
    title: "Banho e tosa",
    description: "Higiene com produtos adequados para cada tipo de pelo.",
    colorClassName: "bg-primary text-primary-foreground",
  },
  {
    icon: Stethoscope,
    title: "Veterinário",
    description: "Consultas, vacinas e acompanhamento da saúde do seu pet.",
    colorClassName: "bg-turquoise text-white",
  },
  {
    icon: ShoppingBag,
    title: "Rações e acessórios",
    description: "Alimentos, brinquedos, camas, coleiras e muito mais.",
    colorClassName: "bg-grape text-white",
  },
  {
    icon: House,
    title: "Hotel para pets",
    description: "Um lugar seguro e confortável enquanto você viaja.",
    colorClassName: "bg-sun text-foreground",
  },
];

export function Services() {
  return (
    <section id="servicos" className="py-16">
      <div className="mx-auto w-full max-w-5xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight">
          Nossos serviços
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(
            ({ icon: Icon, title, description, colorClassName }) => (
              <li key={title} className={cn("rounded-3xl p-6", colorClassName)}>
                <Icon aria-hidden="true" className="size-10" />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm">{description}</p>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
