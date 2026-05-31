import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Search, Heart, ShoppingCart, ChevronDown, Hexagon } from 'lucide-react';
import CartDrawer from '../cart/CartDrawer';
import type { RootState } from '../../app/store';

const Navbar = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full glassmorphism border-b border-white/10 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-lg md:text-xl font-bold text-white shrink-0">
          <Hexagon className="text-primary fill-primary/20" size={24} />
          <span>Shop<span className="text-primary">Vista</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-gray-300">
          <Link to="/" className="text-white hover:text-primary transition-colors">Home</Link>
          <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <Link to="/categories" className="hover:text-primary transition-colors">Categories</Link>
          <Link to="/deals" className="hover:text-primary transition-colors">Deals</Link>
          <div className="flex items-center gap-1 hover:text-primary cursor-pointer transition-colors text-gray-300">
            <span>Pages</span>
            <ChevronDown size={14} />
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <div className="hidden lg:flex items-center bg-[#090d1a] rounded-full px-4 py-2 border border-white/5">
            <input
              type="text"
              placeholder="Search for products..."
              className="bg-transparent text-xs text-white placeholder-gray-500 focus:outline-none w-48"
            />
            <Search size={14} className="text-gray-400 cursor-pointer hover:text-primary" />
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <button className="lg:hidden text-gray-300 hover:text-primary">
              <Search size={20} />
            </button>

            <Link to="/account/wishlist" className="relative text-gray-300 hover:text-primary transition-colors">
              <Heart size={20} className="hover:fill-primary/20" />
              {wishlistItems.length > 0 ? (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-white text-[9px] font-bold flex items-center justify-center rounded-full">
                  {wishlistItems.length}
                </span>
              ) : (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-white text-[9px] font-bold flex items-center justify-center rounded-full">
                  3
                </span>
              )}
            </Link>

            <button
              className="relative text-gray-300 hover:text-primary transition-colors"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart size={20} />
              {cartCount > 0 ? (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#f43f5e] text-white text-[9px] font-bold flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              ) : (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#f43f5e] text-white text-[9px] font-bold flex items-center justify-center rounded-full">
                  5
                </span>
              )}
            </button>

            <Link to="/account" className="w-8 h-8 rounded-full border border-white/10 overflow-hidden hover:border-primary/50 transition-colors">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" 
                alt="User Profile" 
                className="w-full h-full object-cover"
              />
            </Link>
          </div>
        </div>
      </nav>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;
