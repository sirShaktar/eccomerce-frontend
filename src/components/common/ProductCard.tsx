import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Plus } from 'lucide-react';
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
    <div className="group relative bg-[#0f172a] rounded-2xl p-4 border border-white/5 hover:border-primary/50 transition-all hover:-translate-y-1 shadow-lg flex flex-col">
      {showDiscount && hasDiscount && (
        <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">
          -{discountPct}%
        </div>
      )}

      <button
        onClick={handleWishlist}
        className={`absolute top-4 right-4 z-10 transition-colors ${isWishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
      >
        <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
      </button>

      <Link to={`/product/${product.id}`} className="w-full aspect-square bg-background/50 rounded-xl mb-4 overflow-hidden flex items-center justify-center p-4">
        <img src={img} alt={product.title} className="w-full h-full object-contain mix-blend-screen group-hover:scale-110 transition-transform duration-500" />
      </Link>

      <div className="space-y-2 flex-1 flex flex-col">
        <Link to={`/product/${product.id}`} className="text-sm font-semibold text-white line-clamp-2 hover:text-primary transition-colors">
          {product.title}
        </Link>

        {variant === 'deal' ? (
          <div className="flex items-center gap-2">
            <p className="text-primary font-bold">${price.toFixed(2)}</p>
            {hasDiscount && <p className="text-xs text-muted line-through">${product.price.toFixed(2)}</p>}
          </div>
        ) : (
          <div className="flex items-center gap-1 mt-auto pt-2">
            <span className="text-yellow-500 text-[10px]">★</span>
            <span className="text-[10px] text-white font-medium">{product.rating ?? 4.8}</span>
            <span className="text-[10px] text-muted">({product.reviews ?? 120})</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          {variant === 'shop' && <p className="text-primary font-bold">${price.toFixed(2)}</p>}
          {variant === 'deal' && (
            <div className="flex items-center gap-1">
              <span className="text-yellow-500 text-[10px]">★</span>
              <span className="text-[10px] text-white font-medium">{product.rating ?? 4.8}</span>
              <span className="text-[10px] text-muted">({product.reviews ?? 120})</span>
            </div>
          )}
          <button
            onClick={handleAddToCart}
            className="w-8 h-8 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-colors"
          >
            {variant === 'deal' ? <Plus size={14} /> : <ShoppingCart size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
