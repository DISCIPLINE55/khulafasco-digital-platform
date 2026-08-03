import { Link } from 'react-router-dom';
import { SCHOOL } from '@/data/school';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-muted/20 flex flex-col items-center justify-center p-6 text-center">
      <img src={SCHOOL.crestUrl} alt="AKAIS Crest" className="h-14 w-auto object-contain mb-6 opacity-60" />

      <div className="text-7xl font-extrabold text-school-green/20 select-none mb-2">404</div>
      <h1 className="text-2xl font-bold text-foreground mb-2">Page Not Found</h1>
      <p className="text-sm text-muted-foreground max-w-sm mb-8 leading-relaxed">
        The page you are looking for may have been moved or does not exist.
        Please check the URL or return to the homepage.
      </p>

      <div className="flex items-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-school-green text-white px-5 py-2.5 rounded text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <Home size={14} /> Go to Homepage
        </Link>
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 border border-border text-muted-foreground px-5 py-2.5 rounded text-sm font-medium hover:bg-muted transition-colors"
        >
          <ArrowLeft size={14} /> Go Back
        </button>
      </div>

      <p className="mt-12 text-xs text-muted-foreground/50">
        © {new Date().getFullYear()} {SCHOOL.shortName}
      </p>
    </div>
  );
}
