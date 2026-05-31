import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProductById } from '../features/product/productAPI';
import { MOCK_PRODUCTS } from '../data/mockProducts';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Star, Heart, ShoppingCart, Truck, RefreshCcw } from 'lucide-react';
import { addToCart } from '../features/cart/cartSlice';
import { toggleWishlist } from '../features/wishlist/wishlistSlice';
import type { RootState, AppDispatch } from '../app/store';
import toast from 'react-hot-toast';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const { currentProduct, isProductLoading } = useSelector((state: RootState) => state.product);
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);

  const fallback = MOCK_PRODUCTS.find((p) => p.id === id) || MOCK_PRODUCTS[3];
  const product = currentProduct || fallback;

  const [mainImage, setMainImage] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) dispatch(getProductById(id));
  }, [id, dispatch]);

  useEffect(() => {
    const img = product?.images?.[0]?.url || fallback.images[0].url;
    setMainImage(img);
  }, [product, fallback]);

  const price = product?.discountPrice ?? product?.price ?? 0;
  const hasDiscount = product?.discountPrice && product.discountPrice < product.price;
  const discountPct = hasDiscount ? Math.round((1 - product.discountPrice / product.price) * 100) : 0;
  const isWishlisted = wishlistItems.some((i) => i.id === product?.id);

  const images = product?.images?.length
    ? product.images.map((img: any) => img.url)
    : fallback.images.map((img) => img.url);

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product.id,
      name: product.title,
      price,
      qty: quantity,
      img: images[0],
    }));
    toast.success('Added to cart!');
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist({ id: product.id, name: product.title, price, img: images[0] }));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  if (isProductLoading && !product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="flex items-center gap-2 text-xs text-muted mb-8 flex-wrap">
          <span>Home</span> <span>/</span>
          <span>{product.category?.name || 'Electronics'}</span> <span>/</span>
          <span className="text-white">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="space-y-4">
            <div className="w-full aspect-square bg-[#0f172a] rounded-3xl flex items-center justify-center p-6 md:p-8 border border-white/5 relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
              <img src={mainImage} alt={product.title} className="w-full h-full object-contain relative z-10 mix-blend-screen drop-shadow-2xl" />
              {hasDiscount && (
                <div className="absolute top-6 left-6 z-20">
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">-{discountPct}%</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 md:gap-4 overflow-x-auto pb-2">
              {images.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`w-20 h-20 shrink-0 bg-[#0f172a] rounded-xl p-2 border transition-all ${mainImage === img ? 'border-primary shadow-[0_0_15px_rgba(139,92,246,0.3)]' : 'border-white/5 hover:border-primary/50'}`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-contain mix-blend-screen" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="mb-6">
              <h1 className="text-2xl md:text-4xl font-bold text-white mb-4">{product.title}</h1>

              <div className="flex items-center gap-4 mb-6 flex-wrap">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={16} className={i <= 4 ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'} />
                  ))}
                </div>
                <span className="text-sm text-white font-medium">{product.rating ?? 4.8}</span>
                <span className="text-sm text-muted">({product.reviews ?? 120} Reviews)</span>
                <span className="text-sm text-green-400 bg-green-400/10 px-2 py-0.5 rounded">In Stock</span>
              </div>

              <div className="flex items-end gap-4 mb-6">
                <span className="text-3xl md:text-4xl font-bold text-primary">${Number(price).toFixed(2)}</span>
                {hasDiscount && <span className="text-xl text-muted line-through mb-1">${Number(product.price).toFixed(2)}</span>}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed border-b border-white/10 pb-6">
                {product.description || 'Premium quality product with exceptional features and fast delivery. Shop with confidence at ShopVista.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
              <div className="flex items-center bg-[#0f172a] rounded-full border border-white/10 p-1 self-start">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white/5 transition-colors">-</button>
                <span className="w-12 text-center text-white font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white/5 transition-colors">+</button>
              </div>

              <button onClick={handleAddToCart} className="flex-1 bg-primary hover:bg-secondary text-white py-4 rounded-full font-medium flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                <ShoppingCart size={20} /> Add to Cart
              </button>

              <button onClick={handleWishlist} className={`w-14 h-14 rounded-full bg-[#0f172a] border flex items-center justify-center transition-all self-center sm:self-auto ${isWishlisted ? 'text-red-500 border-red-500/50' : 'text-gray-400 border-white/10 hover:text-red-500 hover:border-red-500/50'}`}>
                <Heart size={24} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#0f172a] border border-white/5">
                <Truck className="text-primary shrink-0" size={24} />
                <div>
                  <h4 className="text-sm font-semibold text-white">Free Delivery</h4>
                  <p className="text-xs text-muted">On orders over $50</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#0f172a] border border-white/5">
                <RefreshCcw className="text-primary shrink-0" size={24} />
                <div>
                  <h4 className="text-sm font-semibold text-white">Easy Returns</h4>
                  <p className="text-xs text-muted">30 days return policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetails;
