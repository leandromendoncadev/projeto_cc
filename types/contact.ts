import { z } from "zod";

export const contactLimits = {
  nameMin: 2,
  nameMax: 60,
  petNameMax: 40,
  messageMin: 10,
  messageMax: 500,
} as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(contactLimits.nameMin, "Informe o seu nome.")
    .max(contactLimits.nameMax, "Nome muito longo."),
  /** Opcional: string vazia quando não informado. */
  petName: z
    .string()
    .trim()
    .max(contactLimits.petNameMax, "Nome do pet muito longo."),
  message: z
    .string()
    .trim()
    .min(
      contactLimits.messageMin,
      `Escreva pelo menos ${contactLimits.messageMin} caracteres.`,
    )
    .max(
      contactLimits.messageMax,
      `Use no máximo ${contactLimits.messageMax} caracteres.`,
    ),
});

export type ContactValues = z.infer<typeof contactSchema>;
