import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="bg-white py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-mono text-sm font-medium text-[#C96F00] mb-3">404</p>
        <h1 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] font-bold text-[#10366B]">
          Page not found
        </h1>
        <p className="mt-3 text-[15.5px] text-[#42526E] max-w-md mx-auto">
          The page you are looking for may have moved or does not exist.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#10366B] px-5 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#0A2347]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
