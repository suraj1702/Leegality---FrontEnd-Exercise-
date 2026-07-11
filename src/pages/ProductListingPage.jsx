import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../services/apiService';
import ProductCard from '../components/ProductCard';
import FilterSidebar from '../components/FilterSidebar';
import Pagination from '../components/Pagination';
import { Loader2 } from 'lucide-react';

const ITEMS_PER_PAGE = 12;

export default function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [availableBrands, setAvailableBrands] = useState([]);

  // Tracks which search term we've already auto-set categories for
  // so we don't re-trigger infinite fetch loops
  const autoSetForSearch = useRef('');

  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const categories = searchParams.getAll('category');
  const brands = searchParams.getAll('brand');
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const search = searchParams.get('search') || '';

  // Show sidebar only when there's an active search query
  const showSidebar = Boolean(search);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const skip = (currentPage - 1) * ITEMS_PER_PAGE;
        const data = await fetchProducts(ITEMS_PER_PAGE, skip, categories, search, minPrice, maxPrice, brands);
        setProducts(data.products);
        setTotal(data.total);
        setAvailableBrands(data.availableBrands);

        // Auto-select categories in sidebar when search is active and:
        // 1. We haven't already auto-set for this exact search term
        // 2. User hasn't manually chosen specific categories yet
        if (
          search &&
          autoSetForSearch.current !== search &&
          data.searchResultCategories?.length > 0
        ) {
          autoSetForSearch.current = search;
          const newParams = new URLSearchParams(searchParams);
          newParams.delete('category');
          data.searchResultCategories.forEach(cat => newParams.append('category', cat));
          newParams.set('page', '1');
          setSearchParams(newParams, { replace: true });
        }
      } catch (err) {
        setError('Failed to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [currentPage, searchParams.toString()]);

  const handlePageChange = (newPage) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', newPage.toString());
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  const ProductGrid = () => (
    <>
      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 text-primary-500">
          <Loader2 className="w-12 h-12 animate-spin mb-4" />
          <p className="font-medium animate-pulse">Loading products...</p>
        </div>
      ) : error ? (
        <div className="glass-panel p-8 text-center text-red-400">
          <p className="text-lg font-semibold">{error}</p>
          <button onClick={() => window.location.reload()} className="mt-4 btn-secondary">
            Try Again
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="glass-panel p-16 text-center">
          <h3 className="text-2xl font-bold mb-2">No products found</h3>
          <p className="text-textMuted mb-6">Try adjusting your filters or search term.</p>
          <button onClick={() => setSearchParams(new URLSearchParams())} className="btn-primary">
            Clear All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 40}ms`, animationFillMode: 'both' }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </>
  );

  // ─── Layout 1: No search → full-width grid, no sidebar ───────────────────────
  if (!showSidebar) {
    return (
      <div className="animate-fade-in">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-1">Our Collection</h1>
          {!loading && (
            <p className="text-textMuted text-sm">
              {total} products available
            </p>
          )}
        </div>
        <ProductGrid />
      </div>
    );
  }

  // ─── Layout 2: Active search → sidebar + results ──────────────────────────────
  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-fade-in">
      {/* Sidebar */}
      <div className="w-full lg:w-64 flex-shrink-0">
        <FilterSidebar
          searchParams={searchParams}
          setSearchParams={setSearchParams}
          availableBrands={availableBrands}
        />
      </div>

      {/* Results */}
      <div className="flex-grow">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-0.5">
              Results for <span className="text-primary-400">"{search}"</span>
            </h1>
            {!loading && (
              <p className="text-textMuted text-sm">{total} products found</p>
            )}
          </div>
        </div>
        <ProductGrid />
      </div>
    </div>
  );
}
