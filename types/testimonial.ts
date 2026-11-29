export type Testimonial = {
  id: string;
  author: string;
  /** Nome e tipo do pet do autor, ex.: "Tutora da Mel, golden retriever". */
  pet: string;
  quote: string;
  /** Nota de 1 a 5. */
  rating: 1 | 2 | 3 | 4 | 5;
};
