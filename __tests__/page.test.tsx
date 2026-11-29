import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import Page from "@/app/page";
import { site } from "@/lib/site";

test("renderiza o título principal e os links de WhatsApp", () => {
  render(<Page />);

  expect(
    screen.getByRole("heading", { level: 1, name: /melhor amigo/ }),
  ).toBeDefined();

  const links = screen.getAllByRole("link", { name: /WhatsApp/ });
  expect(links).toHaveLength(2);
  for (const link of links) {
    expect(link.getAttribute("href")).toBe(site.whatsappUrl);
  }
});
