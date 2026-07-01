import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Visual side */}
      <div className="relative hidden lg:block">
        <img
          src="https://images.unsplash.com/photo-1486870591958-9b9d0d1dac36?auto=format&fit=crop&w=1400&q=80"
          alt="Mountain landscape"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/20" />
        <div className="absolute inset-0 flex flex-col justify-between p-10">
          <Logo />
          <div>
            <h2 className="max-w-sm font-display text-3xl font-extrabold leading-tight text-white">
              The mountains are calling. We've already vetted the route.
            </h2>
            <p className="mt-3 max-w-sm text-ink-300">
              Join thousands of explorers on safe, transparent, unforgettable journeys across India.
            </p>
          </div>
        </div>
      </div>

      {/* Form side */}
      <div className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <Link to="/" className="text-sm text-ink-400 hover:text-white">
            ← Back to home
          </Link>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white">{title}</h1>
          <p className="mt-2 text-ink-300">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
