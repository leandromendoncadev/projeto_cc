import type { ContactValues } from "@/types/contact";

/** Monta o link `wa.me` que abre uma conversa com a mensagem preenchida. */
export function buildWhatsAppUrl(phoneNumber: string, message: string) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

/** Transforma os dados do formulário de contato no texto enviado pelo WhatsApp. */
export function formatContactMessage({
  name,
  petName,
  message,
}: ContactValues) {
  const introduction = petName
    ? `Olá! Meu nome é ${name} e meu pet se chama ${petName}.`
    : `Olá! Meu nome é ${name}.`;

  return `${introduction}\n\n${message}`;
}
