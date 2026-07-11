import { useState, useEffect } from 'react';
import { fetchCategories } from '../services/apiService';
import { RotateCcw } from 'lucide-react';

export default function FilterSidebar({ searchParams, setSearchParams, availableBrands = [] }) {
  const [categories, setCategories] = useState([]);

  
  const currentCategories = searchParams.getAll('category');
  const currentSearch = searchParams.get('search') || '';
  const currentMinPrice = searchParams.get('minPrice') || '';
  const currentMaxPrice = searchParams.get('maxPrice') || '';
  const currentBrands = searchParams.getAll('brand');

  const [minPrice, setMinPrice] = useState(currentMinPrice);
  const [maxPrice, setMaxPrice] = useState(currentMaxPrice);


  useEffect(() => {
    setMinPrice(currentMinPrice);
    setMaxPrice(currentMaxPrice);
  }, [currentMinPrice, currentMaxPrice]);

  useEffect(() => {
  
    fetchCategories().then(data => {
      setCategories(Array.isArray(data) ? data : []);
    });
  }, []);

  const handleCategoryChange = (cat, isChecked) => {
    const newParams = new URLSearchParams(searchParams);

    if (isChecked) {
      newParams.append('category', cat);
    } else {
      const remaining = newParams.getAll('category').filter(v => v !== cat);
      newParams.delete('category');
      remaining.forEach(v => newParams.append('category', v));
    }


    newParams.delete('brand');
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleBrandChange = (brand, isChecked) => {
    const newParams = new URLSearchParams(searchParams);

    if (isChecked) {
      newParams.append('brand', brand);
    } else {
      const remaining = newParams.getAll('brand').filter(v => v !== brand);
      newParams.delete('brand');
      remaining.forEach(v => newParams.append('brand', v));
    }

    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleSearchChange = (e) => {
    const newParams = new URLSearchParams(searchParams);
    const val = e.target.value;
    if (val) {
      newParams.set('search', val);
    } else {
      newParams.delete('search');
    }
    newParams.set('page', '1');
    setSearchParams(newParams, { replace: true });
  };

  const handlePriceApply = () => {
    const newParams = new URLSearchParams(searchParams);
    if (minPrice !== '') newParams.set('minPrice', minPrice);
    else newParams.delete('minPrice');

    if (maxPrice !== '') newParams.set('maxPrice', maxPrice);
    else newParams.delete('maxPrice');

    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const showBrands = currentCategories.length > 0;

  return (
    <div className="bg-surface/50 border border-white/10 rounded-xl p-5 sticky top-28 overflow-y-auto max-h-[calc(100vh-8rem)]">
      {/* Header row with Reset button */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-text text-sm uppercase tracking-wide">Filters</h3>
        <button
          onClick={() => setSearchParams(new URLSearchParams())}
          className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors font-medium"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Categories Filter */}
      <div className="mb-6">
        <h3 className="font-bold text-text mb-3 text-sm uppercase tracking-wide">Categories</h3>
        <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
          {categories.map((cat) => (
            <div key={cat} className="flex items-center">
              <input
                id={`cat-${cat}`}
                type="checkbox"
                checked={currentCategories.includes(cat)}
                onChange={(e) => handleCategoryChange(cat, e.target.checked)}
                className="h-4 w-4 accent-blue-500 bg-background border-white/10 rounded focus:ring-blue-500"
              />
              <label htmlFor={`cat-${cat}`} className="ml-3 text-sm text-text capitalize cursor-pointer select-none">
                {cat.replace(/-/g, ' ')}
              </label>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-white/10 my-4" />

      
      {showBrands && (
        <div className="mb-6">
          <h3 className="font-bold text-text mb-3 text-sm uppercase tracking-wide">Brands</h3>
          {availableBrands.length === 0 ? (
            <p className="text-xs text-textMuted italic">No brands available</p>
          ) : (
            <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
              {availableBrands.map((brand) => (
                <div key={brand} className="flex items-center">
                  <input
                    id={`brand-${brand}`}
                    type="checkbox"
                    checked={currentBrands.includes(brand)}
                    onChange={(e) => handleBrandChange(brand, e.target.checked)}
                    className="h-4 w-4 accent-blue-500 bg-background border-white/10 rounded focus:ring-blue-500"
                  />
                  <label htmlFor={`brand-${brand}`} className="ml-3 text-sm text-text cursor-pointer select-none">
                    {brand}
                  </label>
                </div>
              ))}
            </div>
          )}
          <hr className="border-white/10 mt-4" />
        </div>
      )}

      {/* Price Range */}
      <div className="mb-2">
        <h3 className="font-bold text-text mb-3 text-sm uppercase tracking-wide">Price Range</h3>
        <div className="flex gap-2 mb-3">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-1/2 bg-background text-text border border-white/10 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500 placeholder-textMuted"
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-1/2 bg-background text-text border border-white/10 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500 placeholder-textMuted"
          />
        </div>
        <button
          onClick={handlePriceApply}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-md py-1.5 text-sm font-medium transition-colors active:scale-95"
        >
          Apply
        </button>
      </div>
    </div>
  );
}
