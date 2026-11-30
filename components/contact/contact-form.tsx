"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/site";
import { buildWhatsAppUrl, formatContactMessage } from "@/lib/whatsapp";
import {
  contactLimits,
  contactSchema,
  type ContactValues,
} from "@/types/contact";

const defaultValues: ContactValues = { name: "", petName: "", message: "" };

// O valor não muda depois da hidratação, então não há o que assinar.
const subscribeToNothing = () => () => {};

/** `false` no HTML do servidor e `true` depois que o React assume a página. */
function useIsHydrated() {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
}

/**
 * Formulário de contato. O site não tem backend: ao enviar, abre o WhatsApp
 * com a mensagem preenchida, e o usuário confirma o envio por lá.
 */
export function ContactForm() {
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const isHydrated = useIsHydrated();
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues,
  });

  function handleValidSubmit(values: ContactValues) {
    const url = buildWhatsAppUrl(
      site.whatsappNumber,
      formatContactMessage(values),
    );

    window.open(url, "_blank", "noopener,noreferrer");
    // Guardado para o link alternativo, caso o navegador bloqueie a nova aba.
    setSubmittedUrl(url);
  }

  return (
    <form
      noValidate
      aria-label="Formulário de contato"
      onSubmit={form.handleSubmit(handleValidSubmit)}
      // Ao editar um campo, o link gerado antes fica desatualizado.
      onChange={() => setSubmittedUrl(null)}
      className="rounded-3xl border bg-card p-6 text-card-foreground"
    >
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-name">Seu nome</FieldLabel>
              <Input
                {...field}
                id="contact-name"
                autoComplete="name"
                maxLength={contactLimits.nameMax}
                aria-required="true"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="petName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-pet-name">
                Nome do pet (opcional)
              </FieldLabel>
              <Input
                {...field}
                id="contact-pet-name"
                autoComplete="off"
                maxLength={contactLimits.petNameMax}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="message"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="contact-message">Mensagem</FieldLabel>
              <Textarea
                {...field}
                id="contact-message"
                rows={4}
                maxLength={contactLimits.messageMax}
                aria-required="true"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Desabilitado até a hidratação: antes dela, o navegador faria o envio
            nativo e colocaria os dados na URL (também bloqueia o Enter). */}
        <Button
          type="submit"
          size="lg"
          disabled={!isHydrated}
          className="h-12 rounded-full text-base"
        >
          <Send aria-hidden="true" />
          Enviar pelo WhatsApp
        </Button>

        <noscript>
          <p className="text-sm text-muted-foreground">
            Este formulário precisa de JavaScript.{" "}
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4"
            >
              Falar direto no WhatsApp
            </a>
          </p>
        </noscript>

        <p role="status" className="text-sm text-muted-foreground empty:hidden">
          {submittedUrl && (
            <>
              Confirme o envio no WhatsApp. Não abriu?{" "}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4"
              >
                Abrir conversa
              </a>
            </>
          )}
        </p>
      </FieldGroup>
    </form>
  );
}
