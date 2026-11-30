import { buildWhatsAppUrl } from "@/lib/whatsapp";

// Dados fictícios: troque pelos reais antes de publicar.
const whatsappNumber = "5500000000000";
const whatsappMessage = "Olá! Gostaria de agendar um horário para o meu pet.";

export const site = {
  name: "Patinhas Felizes Aula",
  whatsappNumber,
  whatsappUrl: buildWhatsAppUrl(whatsappNumber, whatsappMessage),
  address: "Rua dos Bichos, 123 - Centro",
  hours: "Segunda a sábado, das 8h às 18h",
};
