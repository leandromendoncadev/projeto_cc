import { StarRating } from "@/components/testimonials/star-rating";
import type { Testimonial } from "@/types/testimonial";

export function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  const { author, pet, quote, rating } = testimonial;

  return (
    <figure className="flex h-full flex-col gap-4 rounded-3xl border bg-card p-6 text-card-foreground">
      <StarRating rating={rating} />
      <blockquote className="flex-1">
        <p>“{quote}”</p>
      </blockquote>
      <figcaption>
        <span className="block font-semibold">{author}</span>
        <span className="block text-sm text-muted-foreground">{pet}</span>
      </figcaption>
    </figure>
  );
}
