import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center bg-navy-dark px-6 pt-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-6">404</p>
        <h1 className="font-display text-giant font-bold text-cream">Page not found.</h1>
        <p className="mt-6 text-silver">The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="bg-gold-glossy mt-8 inline-block px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.12em]">
          Back Home
        </Link>
      </div>
    </div>
  );
}