import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Search, Heart, ShoppingCart, User, Hexagon } from 'lucide-react';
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
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <div className="hidden lg:flex items-center bg-[#0f172a] rounded-full px-4 py-2 border border-white/5">
            <input
              type="text"
              placeholder="Search for products..."
              className="bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none w-48"
            />
            <Search size={16} className="text-gray-400 cursor-pointer hover:text-primary" />
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <button className="lg:hidden text-gray-300 hover:text-primary">
              <Search size={20} />
            </button>

            <Link to="/account/wishlist" className="relative text-gray-300 hover:text-primary transition-colors">
              <Heart size={20} />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <button
              className="relative text-gray-300 hover:text-primary transition-colors"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            <Link to="/account" className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px]">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                <User size={16} className="text-gray-300" />
              </div>
            </Link>
          </div>
        </div>
      </nav>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;
