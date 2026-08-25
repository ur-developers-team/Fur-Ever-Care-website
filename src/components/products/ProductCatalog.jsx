import React, { useState, useMemo } from 'react';
import { 
  ShoppingBag, Search, Filter, ArrowUpDown, Star, Eye, 
  Check, Plus, Sparkles, X, ChevronRight, CheckCircle2 
} from 'lucide-react';
import { TiltCard } from '../common/TiltCard';
import { useToast } from '../common/Toast';

export function ProductCatalog({ products = [], loading = false, error = null }) {
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured'); // featured, price-low, price-high, alpha-asc, rating
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  const categories = [
    'All',
    'Dog & Cat Food',
    'Grooming Essentials',
    'Health Supplements',
    'Toys',
    'Bedding & Apparel'
  ];

  // Filtering & Sorting
  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Category filter
    if (selectedCategory !== 'All') {
      list = list.filter(p => p.category === selectedCategory);
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'alpha-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'alpha-desc':
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const handleBuyNow = (product) => {
    setCartCount(prev => prev + 1);
    showToast(`"${product.name}" added to bag (UI Demonstration)!`, 'success');
  };

  return (
    <section id="products" className="py-20 bg-zinc-50/60 dark:bg-zinc-950/40 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-200/80 dark:bg-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-3 font-mono">
              <ShoppingBag className="w-3.5 h-3.5 text-rose-500" />
              <span>Curated Veterinary Marketplace</span>
            </div>
            <h2 className="text-heading-section text-zinc-950 dark:text-white">
              Essential Care &amp; Nutrition
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
              Ethically sourced, veterinarian-tested organic nutrition, orthopedic bedding, grooming essentials, and therapeutic supplements.
            </p>
          </div>

          {/* Demonstration Cart Badge */}
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center gap-3 text-xs font-bold">
              <ShoppingBag className="w-4 h-4 text-zinc-950 dark:text-white" />
              <span>Demo Bag: <span className="font-mono text-emerald-600 dark:text-emerald-400">{cartCount} items</span></span>
            </div>
          </div>
        </div>

        {/* Filter, Search & Sort Control Bar */}
        <div className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-lg mb-10 space-y-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-150 ${
                  selectedCategory === cat
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shadow-sm'
                    : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search, Count & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-3 border-t border-zinc-100 dark:border-zinc-800">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products by name or ingredient..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white text-zinc-900 dark:text-white placeholder-zinc-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Results Count & Sorting Dropdown */}
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="text-xs font-mono text-zinc-400">
                {filteredProducts.length} items
              </span>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase text-zinc-400 hidden lg:flex items-center gap-1 font-mono">
                  <ArrowUpDown className="w-3.5 h-3.5" />
                  Sort:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200 focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="alpha-asc">A – Z</option>
                  <option value="alpha-desc">Z – A</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-20 text-center text-zinc-500">
            <div className="w-10 h-10 border-2 border-zinc-950 dark:border-white border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm font-semibold">Loading verified products catalog...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="py-12 px-6 rounded-3xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-center max-w-lg mx-auto text-rose-700 dark:text-rose-300">
            <p className="text-sm font-bold">Unable to load products dataset.</p>
            <p className="text-xs mt-1 text-rose-500">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="py-16 text-center text-zinc-500 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 max-w-md mx-auto">
            <ShoppingBag className="w-10 h-10 mx-auto mb-3 text-zinc-400" />
            <h4 className="text-base font-bold text-zinc-900 dark:text-white">No products found</h4>
            <p className="text-xs text-zinc-500 mt-1">Try resetting your search query or selecting another category.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <TiltCard key={product.id} maxTilt={6} scale={1.02}>
                <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full group">
                  {/* Product Image & Badge */}
                  <div className="relative h-60 w-full overflow-hidden bg-zinc-950">
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Badge */}
                    {product.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider bg-zinc-950/80 text-white dark:bg-white/90 dark:text-zinc-950 backdrop-blur-sm border border-white/10 shadow-sm">
                        {product.badge}
                      </span>
                    )}
                    {/* Quick View Button on Hover */}
                    <button
                      onClick={() => setQuickViewProduct(product)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-black/80 text-zinc-900 dark:text-white hover:scale-110 transition-transform shadow-md"
                      title="Quick View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-zinc-400 font-mono mb-1">
                        <span>{product.category}</span>
                        <span className="flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          {product.rating}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-zinc-950 dark:text-white group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors line-clamp-2">
                        {product.name}
                      </h3>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Price & Buy Now Actions */}
                    <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] text-zinc-400 uppercase font-mono block">Price</span>
                        <span className="text-xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>

                      <button
                        onClick={() => handleBuyNow(product)}
                        className="px-4 py-2.5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs hover:scale-105 transition-all shadow-md flex items-center gap-1.5"
                      >
                        <span>Buy Now</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        )}
      </div>

      {/* Product Quick-View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden bg-zinc-950 h-64 sm:h-auto">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80';
                  }}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                    {quickViewProduct.category}
                  </span>
                  <h3 className="text-xl font-extrabold mt-2 text-zinc-950 dark:text-white">
                    {quickViewProduct.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-amber-500 font-bold">
                    <Star className="w-4 h-4 fill-current" />
                    <span>{quickViewProduct.rating} / 5.0 ({quickViewProduct.reviewsCount || 85} reviews)</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-3 leading-relaxed">
                    {quickViewProduct.description}
                  </p>

                  {/* Specs */}
                  {quickViewProduct.specs && (
                    <div className="mt-4 p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] space-y-1">
                      {Object.entries(quickViewProduct.specs).map(([key, val]) => (
                        <div key={key} className="flex justify-between">
                          <span className="font-bold text-zinc-500">{key}:</span>
                          <span className="font-medium text-zinc-800 dark:text-zinc-200">{val}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4">
                  <div className="text-2xl font-black text-zinc-950 dark:text-white">
                    ${quickViewProduct.price.toFixed(2)}
                  </div>
                  <button
                    onClick={() => {
                      handleBuyNow(quickViewProduct);
                      setQuickViewProduct(null);
                    }}
                    className="px-6 py-3 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 font-bold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag (Demo)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
