export function formatINR(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const categoryLabels: Record<string, string> = {
  trekking: 'Trekking & Hiking',
  wildlife: 'Wildlife & Safari',
  rafting: 'River Rafting',
  paragliding: 'Paragliding',
};

export const categoryShort: Record<string, string> = {
  trekking: 'Trekking',
  wildlife: 'Wildlife',
  rafting: 'Rafting',
  paragliding: 'Paragliding',
};

/** Percentage discount when originalPrice is set above the current price. 0 if none. */
export function discountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}
