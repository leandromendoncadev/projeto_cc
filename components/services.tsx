import { Bath, House, ShoppingBag, Stethoscope } from "lucide-react";

const services = [
  {
    icon: Bath,
    title: "Banho e tosa",
    description: "Higiene com produtos adequados para cada tipo de pelo.",
  },
  {
    icon: Stethoscope,
    title: "Veterinário",
    description: "Consultas, vacinas e acompanhamento da saúde do seu pet.",
  },
  {
    icon: ShoppingBag,
    title: "Rações e acessórios",
    description: "Alimentos, brinquedos, camas, coleiras e muito mais.",
  },
  {
    icon: House,
    title: "Hotel para pets",
    description: "Um lugar seguro e confortável enquanto você viaja.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-secondary py-16">
      <div className="mx-auto w-full max-w-5xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight">
          Nossos serviços
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="rounded-3xl border bg-card p-6 text-card-foreground"
            >
              <Icon aria-hidden="true" className="size-10 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
