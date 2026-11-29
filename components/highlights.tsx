import { CalendarCheck, Heart, ShieldCheck } from "lucide-react";

const highlights = [
  {
    icon: Heart,
    title: "Atendimento com carinho",
    description: "Cada pet é recebido com paciência e atenção.",
  },
  {
    icon: ShieldCheck,
    title: "Ambiente seguro",
    description: "Espaços limpos e pensados para o bem-estar dos animais.",
  },
  {
    icon: CalendarCheck,
    title: "Agendamento fácil",
    description: "Marque o horário direto pelo WhatsApp.",
  },
];

export function Highlights() {
  return (
    <section id="diferenciais" className="mx-auto w-full max-w-5xl px-6 py-16">
      <h2 className="text-center text-3xl font-bold tracking-tight">
        Por que escolher a gente
      </h2>
      <ul className="mt-10 grid gap-8 md:grid-cols-3">
        {highlights.map(({ icon: Icon, title, description }) => (
          <li key={title} className="flex flex-col items-center text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Icon aria-hidden="true" className="size-8" />
            </span>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
