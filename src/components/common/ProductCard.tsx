import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Plus } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../features/cart/cartSlice';
import { toggleWishlist } from '../../features/wishlist/wishlistSlice';
import type { RootState, AppDispatch } from '../../app/store';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    price: number;
    discountPrice?: number | null;
    images?: { url: string }[];
    rating?: number;
    reviews?: number;
  };
  showDiscount?: boolean;
  variant?: 'shop' | 'deal';
}

const ProductCard = ({ product, showDiscount, variant = 'shop' }: ProductCardProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isWishlisted = wishlistItems.some((i) => i.id === product.id);

  const img = product.images?.[0]?.url || 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=300&auto=format&fit=crop';
  const price = product.discountPrice ?? product.price;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const discountPct = hasDiscount ? Math.round((1 - product.discountPrice! / product.price) * 100) : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(addToCart({ id: product.id, name: product.title, price, qty: 1, img }));
    toast.success('Added to cart!');
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(toggleWishlist({ id: product.id, name: product.title, price, img }));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <div className="group relative bg-[#090d1a]/80 hover:bg-[#0b0f19] rounded-2xl p-4 border border-white/5 hover:border-[#8b5cf6]/40 transition-all duration-300 shadow-xl flex flex-col hover:-translate-y-1">
      {/* Discount Badge */}
      {showDiscount && hasDiscount && (
        <div className="absolute top-4 left-4 z-10 bg-[#f43f5e] text-white text-[9px] font-black px-2 py-0.5 rounded-full">
          -{discountPct}%
        </div>
      )}

      {/* Wishlist Button */}
      <button
        onClick={handleWishlist}
        className={`absolute top-4 right-4 z-10 p-1.5 rounded-full bg-[#050816]/60 border border-white/5 transition-colors ${
          isWishlisted ? 'text-[#f43f5e] border-[#f43f5e]/20' : 'text-gray-400 hover:text-[#f43f5e]'
        }`}
      >
        <Heart size={14} fill={isWishlisted ? 'currentColor' : 'none'} />
      </button>

      {/* Image Container */}
      <Link to={`/product/${product.id}`} className="w-full aspect-square bg-[#050816]/40 rounded-xl mb-4 overflow-hidden flex items-center justify-center p-4">
        <img 
          src={img} 
          alt={product.title} 
          className="max-w-full max-h-full object-contain mix-blend-screen brightness-110 group-hover:scale-105 transition-transform duration-500" 
        />
      </Link>

      <div className="space-y-2 flex-1 flex flex-col justify-between">
        {/* Name and Rating */}
        <div>
          <Link 
            to={`/product/${product.id}`} 
            className="text-xs font-extrabold text-white line-clamp-1 hover:text-[#8b5cf6] transition-colors"
          >
            {product.title}
          </Link>
          
          <div className="flex items-center gap-1 mt-1.5">
            <span className="text-amber-500 text-[9px]">★</span>
            <span className="text-[9px] text-gray-300 font-extrabold">{product.rating ?? 4.8}</span>
            <span className="text-[9px] text-gray-500 font-semibold">({product.reviews ?? 120})</span>
          </div>
        </div>

        {/* Price and Cart Button */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-2">
          <div>
            {hasDiscount ? (
              <div className="flex items-baseline gap-1.5">
                <span className="text-xs font-black text-white">${price.toFixed(2)}</span>
                <span className="text-[9px] text-gray-500 line-through font-bold">${product.price.toFixed(2)}</span>
              </div>
            ) : (
              <span className="text-xs font-black text-white">${price.toFixed(2)}</span>
            )}
          </div>
          
          <button
            onClick={handleAddToCart}
            className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#8b5cf6] to-[#a855f7] hover:opacity-90 text-white flex items-center justify-center shadow-lg transition-transform active:scale-95 shrink-0"
          >
            {variant === 'deal' ? <Plus size={14} /> : <ShoppingBag size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
