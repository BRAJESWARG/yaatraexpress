import { Link } from 'react-router-dom';

export function Logo({ onDark = true }: { onDark?: boolean }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink-950 ring-1 ring-white/10">
        <svg viewBox="0 0 64 64" className="h-6 w-6">
          <path d="M12 46L26 20l8 14 5-8 13 20H12z" fill="#f97316" />
          <path d="M12 46l9-16 7 12-4 4H12z" fill="#10b981" />
          <circle cx="46" cy="18" r="5" fill="#fdba74" />
        </svg>
      </span>
      <span className={`font-display text-lg font-extrabold tracking-tight ${onDark ? 'text-white' : 'text-ink-900'}`}>
        Yaatra<span className="text-ember-500">Express</span>
      </span>
    </Link>
  );
}
