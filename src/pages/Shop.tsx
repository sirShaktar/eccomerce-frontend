import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../features/product/productAPI';
import { MOCK_PRODUCTS } from '../data/mockProducts';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ProductCard from '../components/common/ProductCard';
import { Grid, List, ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import type { RootState, AppDispatch } from '../app/store';

const categories = ['All Categories', 'Electronics', 'Fashion', 'Footwear', 'Watches', 'Bags', 'Beauty', 'Accessories'];
const brands = ['Apple', 'Samsung', 'Nike', 'Sony', 'Canon'];

const Shop = () => {
  const [searchParams] = useSearchParams();
  const [priceRange, setPriceRange] = useState(1000);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const perPage = 12;

  const dispatch = useDispatch<AppDispatch>();
  const { products, isLoading } = useSelector((state: RootState) => state.product);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setSelectedCategory(cat.charAt(0).toUpperCase() + cat.slice(1));
    }
  }, [searchParams]);

  const allProducts = products?.length > 0 ? products : MOCK_PRODUCTS;

  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    if (selectedCategory !== 'All Categories') {
      result = result.filter((p: any) =>
        p.category?.name?.toLowerCase() === selectedCategory.toLowerCase() ||
        p.title?.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    result = result.filter((p: any) => {
      const price = p.discountPrice ?? p.price;
      return price <= priceRange;
    });

    if (minRating > 0) {
      result = result.filter((p: any) => (p.rating ?? 4) >= minRating);
    }

    if (sortBy === 'price-low') result.sort((a: any, b: any) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
    else if (sortBy === 'price-high') result.sort((a: any, b: any) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
    else if (sortBy === 'rating') result.sort((a: any, b: any) => (b.rating ?? 0) - (a.rating ?? 0));

    return result;
  }, [allProducts, selectedCategory, priceRange, minRating, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * perPage, currentPage * perPage);

  const resetFilters = () => {
    setSelectedCategory('All Categories');
    setPriceRange(1000);
    setSelectedBrands([]);
    setMinRating(0);
    setCurrentPage(1);
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const FilterPanel = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-white">Filters</h3>
        <button onClick={resetFilters} className="text-xs text-primary hover:text-white transition-colors">Reset</button>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-white mb-4">Categories</h4>
        <div className="space-y-3">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group" onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${selectedCategory === cat ? 'border-primary' : 'border-white/20 group-hover:border-primary/50'}`}>
                {selectedCategory === cat && <div className="w-2 h-2 rounded-full bg-primary" />}
              </div>
              <span className={`text-sm ${selectedCategory === cat ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'}`}>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-white mb-4">Price Range</h4>
        <input
          type="range"
          min="10"
          max="1000"
          value={priceRange}
          onChange={(e) => { setPriceRange(Number(e.target.value)); setCurrentPage(1); }}
          className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex items-center justify-between mt-2 text-xs text-muted">
          <span>$10</span>
          <span className="text-primary font-medium">${priceRange}</span>
          <span>$1000</span>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-white mb-4">Brand</h4>
        <div className="space-y-3">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleBrand(brand)}>
              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedBrands.includes(brand) ? 'border-primary bg-primary/20' : 'border-white/20 group-hover:border-primary/50'}`}>
                {selectedBrands.includes(brand) && <div className="w-2 h-2 rounded-sm bg-primary" />}
              </div>
              <span className="text-sm text-gray-400 group-hover:text-gray-300">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-white mb-4">Rating</h4>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} onClick={() => { setMinRating(rating); setCurrentPage(1); }} className={`flex items-center gap-2 cursor-pointer p-1 rounded ${minRating === rating ? 'bg-primary/10' : ''}`}>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={`text-xs ${star <= rating ? 'text-yellow-500' : 'text-gray-600'}`}>★</span>
                ))}
              </div>
              <span className="text-xs text-muted">& up</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-xl border border-white/10 bg-gradient-to-br from-[#0f172a] to-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/30 rounded-full blur-2xl" />
        <div className="relative z-10">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center mb-3">
            <span className="text-white text-lg font-bold">%</span>
          </div>
          <h4 className="font-bold text-white mb-1">Special Offer!</h4>
          <p className="text-xs text-gray-300 mb-3">Get 10% off on your first order</p>
          <div className="text-[10px] bg-background/50 px-2 py-1 rounded inline-block text-muted">Use Code: WELCOME10</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 flex flex-col lg:flex-row gap-8">
        <div className="hidden lg:block w-64 shrink-0">
          <FilterPanel />
        </div>

        {showMobileFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/60" onClick={() => setShowMobileFilters(false)} />
            <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-background border-l border-white/10 p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-white">Filters</h3>
                <button onClick={() => setShowMobileFilters(false)} className="text-gray-400 hover:text-white"><X size={20} /></button>
              </div>
              <FilterPanel />
            </div>
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">All Products</h2>
              <div className="flex items-center gap-2 text-xs text-muted">
                <span>Home</span> <ChevronRight size={12} /> <span>Shop</span> <ChevronRight size={12} /> <span className="text-white">All Products</span>
              </div>
              <p className="text-xs text-muted mt-2">
                Showing {(currentPage - 1) * perPage + 1}-{Math.min(currentPage * perPage, filteredProducts.length)} of {filteredProducts.length} results
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={() => setShowMobileFilters(true)} className="lg:hidden flex items-center gap-2 bg-[#0f172a] border border-white/5 text-white text-sm px-4 py-2 rounded-lg">
                <SlidersHorizontal size={16} /> Filters
              </button>
              <div className="hidden sm:flex items-center bg-[#0f172a] rounded-lg p-1 border border-white/5">
                <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-primary/20 text-primary' : 'text-gray-400 hover:text-white'}`}><Grid size={16} /></button>
                <button onClick={() => setViewMode('list')} className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-primary/20 text-primary' : 'text-gray-400 hover:text-white'}`}><List size={16} /></button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted hidden sm:inline">Sort by:</span>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-[#0f172a] border border-white/5 text-xs text-white rounded-lg px-3 py-2 outline-none">
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
            {isLoading ? (
              <div className="col-span-full text-center text-white py-12">Loading products...</div>
            ) : paginatedProducts.length > 0 ? (
              paginatedProducts.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center text-gray-500 py-12">No products found. Try adjusting filters.</div>
            )}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12 flex-wrap">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${currentPage === page ? 'bg-primary text-white' : 'bg-[#0f172a] border border-white/5 text-gray-400 hover:text-white'}`}
                >
                  {page}
                </button>
              ))}
              {totalPages > 5 && <span className="text-gray-500">...</span>}
              {totalPages > 5 && (
                <button onClick={() => setCurrentPage(totalPages)} className="w-8 h-8 rounded-lg bg-[#0f172a] border border-white/5 text-gray-400 hover:text-white flex items-center justify-center text-sm font-medium">
                  {totalPages}
                </button>
              )}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="w-8 h-8 rounded-lg bg-[#0f172a] border border-white/5 text-gray-400 hover:text-white flex items-center justify-center text-sm font-medium disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Shop;
