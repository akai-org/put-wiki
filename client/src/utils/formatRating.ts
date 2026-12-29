const ratingFormatter = new Intl.NumberFormat('pl-PL', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/** Formats a rating with one decimal place and a decimal comma, e.g. `4,3`. */
export function formatRating(rating: number): string {
  return ratingFormatter.format(rating);
}
