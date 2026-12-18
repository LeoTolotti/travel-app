import type { Destination } from '@/types/destination';

export const ALL_CATEGORIES = 'All';

/** Splits "Zermatt, Switzerland" into place and country. */
export function splitName(name: string) {
  const [place, ...rest] = name.split(',');
  return { place: place.trim(), country: rest.join(',').trim() };
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function filterByCategory(
  destinations: Destination[],
  category: string,
) {
  if (category === ALL_CATEGORIES) return destinations;
  return destinations.filter((d) => d.categories.includes(category));
}

/** Number of full, half and empty stars for a 0–5 rating. */
export function starCounts(rating: number) {
  const value = Math.min(Math.max(rating, 0), 5);
  const full = Math.floor(value);
  const half = value - full >= 0.5 ? 1 : 0;
  return { full, half, empty: 5 - full - half };
}

/** Matches the query against names and categories, ignoring case. */
export function searchDestinations(destinations: Destination[], query: string) {
  const text = query.trim().toLowerCase();
  if (!text) return destinations;
  return destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(text) ||
      d.categories.some((category) => category.toLowerCase().includes(text)),
  );
}
