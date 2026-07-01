import { Star } from 'lucide-react';

export function Stars({ rating, count, className = '' }: { rating: number; count?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <Star className="h-4 w-4 fill-ember-400 text-ember-400" />
      <span className="font-semibold text-white">{rating.toFixed(1)}</span>
      {count !== undefined && <span className="text-ink-300">({count})</span>}
    </span>
  );
}
