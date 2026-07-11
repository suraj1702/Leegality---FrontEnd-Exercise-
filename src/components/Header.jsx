import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams ,useLocation} from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';

const DEBOUNCE_DELAY = 500;

export default function Header() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || '');
  
  // Use the new custom debounce hook
  const debouncedQuery = useDebounce(query, DEBOUNCE_DELAY);
  
  // Track initial mount so we don't trigger navigation when the component first loads
  const isInitialMount = useRef(true);

  const location = useLocation();

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Only auto-navigate based on typing if we are actually on the listing page.
    // If the user navigates to a product details page while typing, don't kick them back.
    if (location.pathname !== '/') {
      return;
    }

    const params = new URLSearchParams(location.search);
    if (debouncedQuery.trim()) {
      params.set('search', debouncedQuery.trim());
      params.set('page', '1');
      navigate(`/?${params.toString()}`);
    } else {
      // If search is cleared, we should retain other filters, just remove search
      params.delete('search');
      navigate(`/?${params.toString()}`);
    }
  }, [debouncedQuery, location.pathname, location.search, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('search', query.trim());
    params.set('page', '1');
    console.log(params)
    navigate(`/?${params.toString()}`);
  };

  const clearSearch = () => {
    setQuery('');
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 glass-panel rounded-none border-t-0 border-x-0 px-6 py-3 flex items-center justify-between gap-4 mb-8">
      {/* Logo */}
      <span
        className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-teal-300 bg-clip-text text-transparent cursor-pointer flex-shrink-0"
        onClick={() => { setQuery(''); navigate('/'); }}
      >
        E-Commerce
      </span>

  
      <form onSubmit={handleSubmit} className="flex-grow max-w-xl">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-textMuted" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-background/70 border border-white/10 rounded-full pl-10 pr-10 py-2 text-sm text-text placeholder-textMuted focus:outline-none focus:border-primary-500 transition-colors"
          />

          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-textMuted hover:text-text transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

   
      <div className="flex gap-3 flex-shrink-0">
     
      </div>
    </header>
  );
}
