import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { removeFromWishlist } from '../../features/wishlist/wishlistSlice';
import { addToCart } from '../../features/cart/cartSlice';
import type { RootState, AppDispatch } from '../../app/store';
import toast from 'react-hot-toast';

const AccountWishlist = () => {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.wishlist.items);

  const handleAddToCart = (item: typeof items[0]) => {
    dispatch(addToCart({ id: item.id, name: item.name, price: item.price, qty: 1, img: item.img }));
    toast.success('Added to cart!');
  };

  const handleMoveAllToCart = () => {
    items.forEach((item) => {
      dispatch(addToCart({ id: item.id, name: item.name, price: item.price, qty: 1, img: item.img }));
    });
    toast.success(`${items.length} items added to cart!`);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">My Wishlist</h1>
          <p className="text-muted text-sm">{items.length} item{items.length !== 1 ? 's' : ''} saved</p>
        </div>
        {items.length > 0 && (
          <button onClick={handleMoveAllToCart} className="flex items-center gap-2 bg-primary hover:bg-secondary text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all">
            <ShoppingCart size={16} /> Add All to Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 bg-[#0f172a] rounded-2xl border border-white/5">
          <Heart className="mx-auto text-primary mb-4" size={48} />
          <h2 className="text-lg font-bold text-white mb-2">Your wishlist is empty</h2>
          <p className="text-muted text-sm mb-6">Save items you love by clicking the heart icon on any product.</p>
          <Link to="/shop" className="inline-block bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-medium transition-all">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {items.map((item) => (
            <div key={item.id} className="bg-[#0f172a] rounded-2xl p-4 border border-white/5 hover:border-primary/50 transition-all group">
              <div className="aspect-square bg-background/50 rounded-xl mb-4 overflow-hidden flex items-center justify-center p-4">
                <img src={item.img} alt={item.name} className="w-full h-full object-contain mix-blend-screen group-hover:scale-110 transition-transform duration-500" />
              </div>
              <Link to={`/product/${item.id}`} className="text-sm font-semibold text-white hover:text-primary transition-colors line-clamp-2">{item.name}</Link>
              <p className="text-primary font-bold mt-2 mb-4">${item.price.toFixed(2)}</p>
              <div className="flex items-center gap-2">
                <button onClick={() => handleAddToCart(item)} className="flex-1 bg-primary hover:bg-secondary text-white py-2 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition-all">
                  <ShoppingCart size={16} /> Add to Cart
                </button>
                <button onClick={() => { dispatch(removeFromWishlist(item.id)); toast.success('Removed from wishlist'); }} className="p-2 text-red-500/70 hover:text-red-500 border border-white/10 rounded-xl hover:border-red-500/50 transition-all">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AccountWishlist;
