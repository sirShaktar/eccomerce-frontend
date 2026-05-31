import { useState } from 'react';
import { Hexagon, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Subscribed to newsletter!');
      setEmail('');
    }
  };

  return (
    <footer className="w-full border-t border-white/10 mt-12">
      {/* Newsletter - prominent on mobile per design */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-[#0f172a] rounded-2xl p-8 md:p-12 border border-white/5 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
          <div className="flex-1 relative z-10">
            <h3 className="text-2xl font-bold text-white mb-2">Subscribe to our Newsletter</h3>
            <p className="text-muted text-sm mb-6">Get the latest deals, new arrivals, and exclusive offers delivered to your inbox.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-background border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50"
                required
              />
              <button type="submit" className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-medium transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                Subscribe
              </button>
            </form>
          </div>
          <div className="hidden md:flex w-32 h-32 bg-primary/20 rounded-2xl items-center justify-center relative z-10">
            <Mail size={64} className="text-primary" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white mb-4">
            <Hexagon className="text-primary fill-primary/20" size={24} />
            <span>Shop<span className="text-primary">Vista</span></span>
          </Link>
          <p className="text-xs text-muted">Discover. Shop. Enjoy Life. Your premium destination for top brands.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Shop</h4>
          <ul className="space-y-2 text-xs text-muted">
            <li><Link to="/shop" className="hover:text-primary transition-colors">All Products</Link></li>
            <li><Link to="/deals" className="hover:text-primary transition-colors">Flash Deals</Link></li>
            <li><Link to="/categories" className="hover:text-primary transition-colors">Categories</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Support</h4>
          <ul className="space-y-2 text-xs text-muted">
            <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Returns</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Shipping Info</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Account</h4>
          <ul className="space-y-2 text-xs text-muted">
            <li><Link to="/account" className="hover:text-primary transition-colors">My Account</Link></li>
            <li><Link to="/account/orders" className="hover:text-primary transition-colors">My Orders</Link></li>
            <li><Link to="/account/wishlist" className="hover:text-primary transition-colors">Wishlist</Link></li>
            <li><Link to="/login" className="hover:text-primary transition-colors">Login</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-4 text-center text-xs text-muted">
        © 2026 ShopVista. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
