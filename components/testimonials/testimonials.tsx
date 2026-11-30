import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { testimonials } from "@/lib/testimonials";

export function Testimonials() {
  return (
    <section id="depoimentos" className="bg-turquoise-soft py-16">
      <div className="mx-auto w-full max-w-5xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight">
          O que dizem os tutores
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
