import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../features/product/productAPI';
import { MOCK_PRODUCTS } from '../data/mockProducts';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ProductCard from '../components/common/ProductCard';
import { Grid, List, ChevronRight, SlidersHorizontal, X, Gift } from 'lucide-react';
import type { RootState, AppDispatch } from '../app/store';

const categories = ['All Categories', 'Electronics', 'Fashion', 'Footwear', 'Watches', 'Bags', 'Beauty', 'Accessories'];
const brands = [
  { name: 'Apple', count: 32 },
  { name: 'Samsung', count: 25 },
  { name: 'Nike', count: 24 },
  { name: 'Sony', count: 18 },
  { name: 'Canon', count: 10 }
];

const ratingCounts = [
  { rating: 5, count: 120 },
  { rating: 4, count: 95 },
  { rating: 3, count: 40 },
  { rating: 2, count: 15 },
  { rating: 1, count: 10 }
];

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
      const formatted = cat.charAt(0).toUpperCase() + cat.slice(1);
      setSelectedCategory(categories.includes(formatted) ? formatted : 'All Categories');
    }
  }, [searchParams]);

  const allProducts = products?.length > 0 ? products : MOCK_PRODUCTS;

  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    // Category Filter
    if (selectedCategory !== 'All Categories') {
      result = result.filter((p: any) =>
        p.category?.name?.toLowerCase() === selectedCategory.toLowerCase() ||
        p.title?.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    // Price Filter
    result = result.filter((p: any) => {
      const price = p.discountPrice ?? p.price;
      return price <= priceRange;
    });

    // Brand Filter
    if (selectedBrands.length > 0) {
      result = result.filter((p: any) =>
        selectedBrands.some(brand => p.title?.toLowerCase().includes(brand.toLowerCase()))
      );
    }

    // Rating Filter
    if (minRating > 0) {
      result = result.filter((p: any) => (p.rating ?? 4) >= minRating);
    }

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a: any, b: any) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
    } else if (sortBy === 'price-high') {
      result.sort((a: any, b: any) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
    } else if (sortBy === 'rating') {
      result.sort((a: any, b: any) => (b.rating ?? 0) - (a.rating ?? 0));
    }

    return result;
  }, [allProducts, selectedCategory, priceRange, selectedBrands, minRating, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * perPage, currentPage * perPage);

  const resetFilters = () => {
    setSelectedCategory('All Categories');
    setPriceRange(1000);
    setSelectedBrands([]);
    setMinRating(0);
    setCurrentPage(1);
  };

  const toggleBrand = (brandName: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brandName) ? prev.filter((b) => b !== brandName) : [...prev, brandName]
    );
  };

  const FilterPanel = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Filters</h3>
        <button onClick={resetFilters} className="text-xs font-bold text-[#8b5cf6] hover:text-white transition-colors">Reset</button>
      </div>

      {/* Categories */}
      <div>
        <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-4">Categories</h4>
        <div className="space-y-3">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group" onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${selectedCategory === cat ? 'border-[#8b5cf6]' : 'border-white/10 group-hover:border-[#8b5cf6]/50'}`}>
                {selectedCategory === cat && <div className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6]" />}
              </div>
              <span className={`text-xs font-semibold ${selectedCategory === cat ? 'text-white font-bold' : 'text-gray-400 group-hover:text-gray-300'}`}>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-4">Price Range</h4>
        <input
          type="range"
          min="10"
          max="1000"
          value={priceRange}
          onChange={(e) => { setPriceRange(Number(e.target.value)); setCurrentPage(1); }}
          className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#8b5cf6] transition-all"
          style={{ background: `linear-gradient(to right, #8b5cf6 0%, #8b5cf6 ${((priceRange - 10) / 9.9)}%, rgba(255,255,255,0.1) ${((priceRange - 10) / 9.9)}%, rgba(255,255,255,0.1) 100%)` }}
        />
        <div className="flex items-center justify-between mt-2.5 text-[10px] text-gray-500 font-bold">
          <span>$10</span>
          <span className="text-[#8b5cf6] font-black">${priceRange}</span>
          <span>$1000</span>
        </div>
      </div>

      {/* Brand */}
      <div>
        <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-4">Brand</h4>
        <div className="space-y-3">
          {brands.map((brand) => (
            <label key={brand.name} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleBrand(brand.name)}>
              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedBrands.includes(brand.name) ? 'border-[#8b5cf6] bg-[#8b5cf6]/10' : 'border-white/10 group-hover:border-[#8b5cf6]/50'}`}>
                {selectedBrands.includes(brand.name) && <div className="w-1.5 h-1.5 rounded-sm bg-[#8b5cf6]" />}
              </div>
              <span className="text-xs font-semibold text-gray-400 group-hover:text-gray-300">
                {brand.name} <span className="text-[10px] text-gray-600 font-bold">({brand.count})</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-4">Rating</h4>
        <div className="space-y-2.5">
          {ratingCounts.map((item) => (
            <div 
              key={item.rating} 
              onClick={() => { setMinRating(item.rating); setCurrentPage(1); }} 
              className={`flex items-center justify-between cursor-pointer p-1.5 rounded-lg border transition-colors ${minRating === item.rating ? 'bg-[#8b5cf6]/10 border-[#8b5cf6]/20' : 'border-transparent hover:bg-white/5'}`}
            >
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className={`text-xs ${star <= item.rating ? 'text-amber-500' : 'text-gray-600'}`}>★</span>
                ))}
              </div>
              <span className="text-[10px] text-gray-500 font-extrabold">({item.count})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sort By inside panel */}
      <div>
        <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-4">Sort By</h4>
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)} 
          className="w-full bg-[#050816] border border-white/5 text-xs text-gray-300 rounded-lg px-3 py-2.5 outline-none font-semibold focus:border-[#8b5cf6]/50 transition-colors"
        >
          <option value="newest">Newest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Special Offer Card */}
      <div className="p-5 rounded-2xl border border-[#d946ef]/10 bg-gradient-to-br from-[#090d1a] to-[#d946ef]/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#d946ef]/10 rounded-full blur-2xl" />
        <div className="relative z-10">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#8b5cf6] to-[#d946ef] flex items-center justify-center mb-3 text-white shadow-lg">
            <Gift size={16} />
          </div>
          <h4 className="text-xs font-black text-white mb-1">Special Offer!</h4>
          <p className="text-[10px] text-gray-400 mb-4 font-semibold">Get 10% off on your first order</p>
          <div className="text-[9px] font-black bg-[#050816]/80 text-[#d946ef] border border-[#d946ef]/20 px-3 py-1.5 rounded-lg inline-block uppercase tracking-wider">
            Use Code: WELCOME10
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8">
        
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-64 shrink-0">
          <div className="bg-[#090d1a]/30 border border-white/5 rounded-2xl p-6 sticky top-24">
            <FilterPanel />
          </div>
        </div>

        {/* Mobile Filters Drawer */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)} />
            <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-[#050816] border-l border-white/10 p-6 overflow-y-auto z-10">
              <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">Filters</h3>
                <button onClick={() => setShowMobileFilters(false)} className="text-gray-400 hover:text-white"><X size={20} /></button>
              </div>
              <FilterPanel />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4 border-b border-white/5 pb-6">
            <div>
              <h2 className="text-xl font-extrabold text-white mb-2">All Products</h2>
              <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-extrabold uppercase tracking-wider">
                <span>Home</span> <ChevronRight size={10} /> <span>Shop</span> <ChevronRight size={10} /> <span className="text-[#8b5cf6]">All Products</span>
              </div>
              <p className="text-[10px] text-gray-500 font-bold mt-2">
                Showing {(currentPage - 1) * perPage + 1}-{Math.min(currentPage * perPage, filteredProducts.length)} of {filteredProducts.length} results
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={() => setShowMobileFilters(true)} className="lg:hidden flex items-center gap-2 bg-[#090d1a] border border-white/5 text-white text-xs px-4 py-2 rounded-xl font-bold">
                <SlidersHorizontal size={14} /> Filters
              </button>
              
              <div className="hidden sm:flex items-center bg-[#050816] rounded-xl p-1 border border-white/5">
                <button 
                  onClick={() => setViewMode('grid')} 
                  className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-[#8b5cf6]/10 text-[#8b5cf6]' : 'text-gray-500 hover:text-white'}`}
                >
                  <Grid size={14} />
                </button>
                <button 
                  onClick={() => setViewMode('list')} 
                  className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-[#8b5cf6]/10 text-[#8b5cf6]' : 'text-gray-500 hover:text-white'}`}
                >
                  <List size={14} />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-wider hidden sm:inline">Sort by:</span>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)} 
                  className="bg-[#090d1a] border border-white/5 text-xs text-white font-bold rounded-xl px-3 py-2 outline-none focus:border-[#8b5cf6]/50 transition-colors"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active Filter Chips */}
          {(selectedCategory !== 'All Categories' || priceRange < 1000 || selectedBrands.length > 0 || minRating > 0) && (
            <div className="flex flex-wrap items-center gap-2 mb-6 p-3 rounded-2xl bg-[#090d1a]/40 border border-white/5 backdrop-blur-md">
              <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-wider mr-1">Active Filters:</span>
              
              {selectedCategory !== 'All Categories' && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 text-[#a855f7] text-[10px] font-bold">
                  <span>Category: {selectedCategory}</span>
                  <button 
                    onClick={() => { setSelectedCategory('All Categories'); setCurrentPage(1); }}
                    className="hover:text-white transition-colors"
                  >
                    <X size={10} />
                  </button>
                </div>
              )}

              {priceRange < 1000 && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d946ef]/10 border border-[#d946ef]/20 text-[#d946ef] text-[10px] font-bold">
                  <span>Price: &le; ${priceRange}</span>
                  <button 
                    onClick={() => { setPriceRange(1000); setCurrentPage(1); }}
                    className="hover:text-white transition-colors"
                  >
                    <X size={10} />
                  </button>
                </div>
              )}

              {selectedBrands.map(brand => (
                <div key={brand} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-white text-[10px] font-bold">
                  <span>Brand: {brand}</span>
                  <button 
                    onClick={() => toggleBrand(brand)}
                    className="hover:text-primary transition-colors"
                  >
                    <X size={10} />
                  </button>
                </div>
              ))}

              {minRating > 0 && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold">
                  <span>Rating: {minRating}+ ★</span>
                  <button 
                    onClick={() => { setMinRating(0); setCurrentPage(1); }}
                    className="hover:text-white transition-colors"
                  >
                    <X size={10} />
                  </button>
                </div>
              )}

              <button 
                onClick={resetFilters}
                className="text-[10px] font-black text-[#f43f5e] hover:text-white hover:bg-[#f43f5e]/10 px-3 py-1 rounded-full border border-transparent hover:border-[#f43f5e]/20 transition-all ml-auto"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Product Grid */}
          <div className={`grid gap-5 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
            {isLoading ? (
              <div className="col-span-full text-center text-gray-400 py-12 text-sm font-semibold">Loading products...</div>
            ) : paginatedProducts.length > 0 ? (
              paginatedProducts.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center text-gray-500 py-12 text-sm font-semibold">No products found. Try adjusting filters.</div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12 flex-wrap">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black transition-all ${
                    currentPage === page 
                      ? 'bg-gradient-to-tr from-[#8b5cf6] to-[#a855f7] text-white shadow-lg shadow-[#8b5cf6]/20' 
                      : 'bg-[#090d1a] border border-white/5 text-gray-400 hover:text-white hover:border-[#8b5cf6]/30'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={() => { setCurrentPage((p) => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                disabled={currentPage === totalPages}
                className="w-8 h-8 rounded-lg bg-[#090d1a] border border-white/5 text-gray-400 hover:text-white hover:border-[#8b5cf6]/30 flex items-center justify-center text-xs font-black disabled:opacity-40 disabled:hover:text-gray-400 disabled:hover:border-white/5"
              >
                <ChevronRight size={14} />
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
