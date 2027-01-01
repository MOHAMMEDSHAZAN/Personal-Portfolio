import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center px-4 pt-24 text-center">
      <div className="glass-panel max-w-md rounded-2xl p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-text-primary">Page not found</h1>
        <p className="mt-2 text-sm text-text-secondary">
          The route you requested does not exist in this portfolio.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent-blue px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-accent-blue/80"
        >
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Link>
      </div>
    </main>
  );
}
