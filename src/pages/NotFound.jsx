import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center bg-ink px-6 pt-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-6">404</p>
        <h1 className="font-display text-giant font-bold text-warmwhite">Page not found.</h1>
        <p className="mt-6 text-concrete">The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="mt-8 inline-block bg-orange px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.12em] text-ink hover:bg-warmwhite">
          Back Home
        </Link>
      </div>
    </div>
  );
}