import type { Testimonial } from "@/types/testimonial";

// Depoimentos fictícios: troque por depoimentos reais (e autorizados) antes de publicar.
export const testimonials: Testimonial[] = [
  {
    id: "ana-mel",
    author: "Ana Souza",
    pet: "Tutora da Mel, golden retriever",
    quote:
      "A Mel volta do banho cheirosa e tranquila. Dá para ver o carinho da equipe.",
    rating: 5,
  },
  {
    id: "carlos-thor",
    author: "Carlos Lima",
    pet: "Tutor do Thor, bulldog",
    quote:
      "O veterinário explicou tudo com calma e acompanhou a recuperação do Thor.",
    rating: 5,
  },
  {
    id: "juliana-nina",
    author: "Juliana Alves",
    pet: "Tutora da Nina, gata",
    quote:
      "Deixei a Nina no hotel durante uma viagem e recebi notícias todos os dias.",
    rating: 4,
  },
];
