import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { ContactForm } from "@/components/contact/contact-form";
import { site } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const openWindow = vi.fn();

beforeEach(() => {
  vi.stubGlobal("open", openWindow);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  openWindow.mockReset();
});

function fill(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

function submit() {
  fireEvent.click(
    screen.getByRole("button", { name: "Enviar pelo WhatsApp" }),
  );
}

test("mantém o envio desabilitado no HTML do servidor", () => {
  const container = document.createElement("div");
  container.innerHTML = renderToString(<ContactForm />);

  expect(container.querySelector("button")?.disabled).toBe(true);
});

test("habilita o envio depois de carregar no cliente", () => {
  render(<ContactForm />);

  const button = screen.getByRole<HTMLButtonElement>("button", {
    name: "Enviar pelo WhatsApp",
  });
  expect(button.disabled).toBe(false);
});

test("mostra os erros e não abre o WhatsApp com campos inválidos", async () => {
  render(<ContactForm />);
  fill("Seu nome", "   ");
  submit();

  expect(await screen.findByText("Informe o seu nome.")).toBeDefined();
  expect(screen.getByText("Escreva pelo menos 10 caracteres.")).toBeDefined();
  expect(openWindow).not.toHaveBeenCalled();
});

test("abre o WhatsApp com a mensagem montada a partir dos campos", async () => {
  render(<ContactForm />);
  fill("Seu nome", "  Ana  ");
  fill("Nome do pet (opcional)", "Mel");
  fill("Mensagem", "Quero agendar um banho & tosa.");
  submit();

  const expectedUrl = buildWhatsAppUrl(
    site.whatsappNumber,
    "Olá! Meu nome é Ana e meu pet se chama Mel.\n\nQuero agendar um banho & tosa.",
  );

  await waitFor(() =>
    expect(openWindow).toHaveBeenCalledWith(
      expectedUrl,
      "_blank",
      "noopener,noreferrer",
    ),
  );
  const fallback = screen.getByRole("link", { name: "Abrir conversa" });
  expect(fallback.getAttribute("href")).toBe(expectedUrl);

  fill("Mensagem", "Outra mensagem qualquer.");
  expect(screen.queryByRole("link", { name: "Abrir conversa" })).toBeNull();
});

test("não cita o pet quando o nome não é informado", async () => {
  render(<ContactForm />);
  fill("Seu nome", "Carlos");
  fill("Mensagem", "Vocês atendem aos sábados?");
  submit();

  await waitFor(() => expect(openWindow).toHaveBeenCalledOnce());
  expect(openWindow.mock.calls[0][0]).toBe(
    buildWhatsAppUrl(
      site.whatsappNumber,
      "Olá! Meu nome é Carlos.\n\nVocês atendem aos sábados?",
    ),
  );
});
