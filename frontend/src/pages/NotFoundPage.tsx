import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="grid min-h-screen place-items-center px-5 pt-20 text-center">
      <div>
        <Compass className="mx-auto h-16 w-16 animate-float text-ember-400" />
        <p className="mt-6 font-display text-6xl font-extrabold text-white">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold text-white">You've wandered off the trail</h1>
        <p className="mx-auto mt-3 max-w-sm text-ink-400">
          This path doesn't exist on our map. Let's get you back to base camp.
        </p>
        <Link to="/" className="btn-primary mx-auto mt-7">
          Back to home
        </Link>
      </div>
    </div>
  );
}
