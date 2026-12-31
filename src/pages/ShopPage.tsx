import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type ProductCategory } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
type CategoryFilter = 'All' | ProductCategory;

const CATEGORY_OPTIONS: CategoryFilter[] = [
  'All',
  ...CATEGORIES.map((category) => category.name),
];

function parseCategoryParam(value: string | null): CategoryFilter {
  if (!value) return 'All';
  const match = CATEGORY_OPTIONS.find(
    (option) => option.toLowerCase() === value.toLowerCase()
  );
  return match ?? 'All';
}

export function ShopPage() {
  useDocumentTitle(
    'Shop',
    'Browse all skincare, makeup, haircare, and body care essentials. Search, filter by category, and sort by price.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = parseCategoryParam(searchParams.get('category'));
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const handleCategoryChange = (category: CategoryFilter) => {
    const next = new URLSearchParams(searchParams);
    if (category === 'All') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSortBy('featured');
    const next = new URLSearchParams(searchParams);
    next.delete('category');
    setSearchParams(next, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'All' && product.category !== activeCategory) {
        return false;
      }
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.ingredients.toLowerCase().includes(query)
      );
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
        break;
    }
    return sorted;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl sm:text-5xl text-[#2B2B2B]">
          Shop all
        </h1>
        <p className="mt-3 text-base text-[#5C5553]">
          Twelve everyday essentials across skincare, makeup, haircare, and body care.
        </p>
      </div>

      {/* Filter & search controls */}
      <div className="mt-8 sm:mt-10 pb-6 border-b border-[#E5DCD9] space-y-5">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <Search
              className="w-4 h-4 text-[#5C5553] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="product-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by name, category, or ingredient"
              className="w-full rounded-lg border border-[#DCD0CC] bg-white pl-10 pr-9 py-2.5 text-sm text-[#2B2B2B] placeholder:text-[#7B726F] focus:border-[#9D4E5F] focus:outline-none min-h-[42px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C5553] hover:text-[#2B2B2B] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 md:ml-auto">
            <label htmlFor="product-sort" className="text-sm text-[#5C5553] whitespace-nowrap">
              Sort by
            </label>
            <select
              id="product-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="rounded-lg border border-[#DCD0CC] bg-white px-3.5 py-2.5 text-sm text-[#2B2B2B] focus:border-[#9D4E5F] focus:outline-none min-h-[42px] cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_OPTIONS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-lg px-3.5 py-2 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                    isActive
                      ? 'bg-[#2B2B2B] text-[#FAF7F5] font-medium'
                      : 'bg-[#F1DEDB]/70 text-[#2B2B2B] hover:bg-[#F1DEDB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            aria-atomic="true"
            className="text-xs text-[#5C5553] tabular-nums whitespace-nowrap"
          >
            Showing {filteredProducts.length} of {PRODUCTS.length} products
          </p>
        </div>
      </div>

      {/* Product grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-12">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-14 rounded-2xl bg-[#F1DEDB]/55 px-6 py-14 text-center">
          <h2 className="font-serif text-2xl text-[#2B2B2B]">No matching products</h2>
          <p className="mt-2 text-sm text-[#5C5553]">
            Try another search term or view all categories.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-6 inline-flex items-center rounded-lg bg-[#9D4E5F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#833D4C] transition-colors cursor-pointer min-h-[42px]"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
