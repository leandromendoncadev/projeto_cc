import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

const MAX_RATING = 5;

/** Exibe uma nota em estrelas, anunciada como texto por leitores de tela. */
export function StarRating({ rating }: { rating: number }) {
  return (
    <div
      role="img"
      aria-label={`Nota ${rating} de ${MAX_RATING}`}
      className="flex gap-1"
    >
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={cn(
            "size-5 text-primary",
            index < rating ? "fill-primary" : "opacity-40",
          )}
        />
      ))}
    </div>
  );
}
