import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Testimonials } from "@/components/testimonials/testimonials";
import { testimonials } from "@/lib/testimonials";

afterEach(cleanup);

test("renderiza um card com autor, texto e nota para cada depoimento", () => {
  render(<Testimonials />);

  expect(screen.getAllByRole("listitem")).toHaveLength(testimonials.length);

  for (const { author, quote } of testimonials) {
    expect(screen.getByText(author)).toBeDefined();
    expect(screen.getByText(`“${quote}”`)).toBeDefined();
  }

  const ratings = screen.getAllByRole("img", { name: /Nota \d de 5/ });
  expect(ratings.map((rating) => rating.getAttribute("aria-label"))).toEqual(
    testimonials.map(({ rating }) => `Nota ${rating} de 5`),
  );
});
