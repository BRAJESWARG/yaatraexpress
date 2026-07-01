import { Loader2 } from 'lucide-react';

export function Loader({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24 text-ink-300">
      <Loader2 className="h-8 w-8 animate-spin text-ember-400" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function EmptyState({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="card flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
      <p className="font-display text-lg font-semibold text-white">{title}</p>
      {subtitle && <p className="max-w-sm text-sm text-ink-400">{subtitle}</p>}
    </div>
  );
}
