import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Package, Heart, MapPin, Settings, LogOut, ChevronRight } from 'lucide-react';
import { logoutUser } from '../../features/auth/authAPI';
import type { RootState, AppDispatch } from '../../app/store';
import toast from 'react-hot-toast';

const AccountOverview = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const storedUser = localStorage.getItem('user');
  const currentUser = user || (storedUser ? JSON.parse(storedUser) : null);
  const cartCount = useSelector((state: RootState) => state.cart.items.reduce((s, i) => s + i.qty, 0));
  const wishlistCount = useSelector((state: RootState) => state.wishlist.items.length);
  const orderCount = useSelector((state: RootState) => state.order.orders.length);
  const addressCount = useSelector((state: RootState) => state.address.addresses.length);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    toast.success('Logged out');
    navigate('/login');
  };

  const menuItems = [
    { icon: Package, label: 'My Orders', path: '/account/orders', desc: `${orderCount} order${orderCount !== 1 ? 's' : ''}` },
    { icon: Heart, label: 'Wishlist', path: '/account/wishlist', desc: `${wishlistCount} saved item${wishlistCount !== 1 ? 's' : ''}` },
    { icon: MapPin, label: 'Addresses', path: '/account/addresses', desc: `${addressCount} saved address${addressCount !== 1 ? 'es' : ''}` },
    { icon: Settings, label: 'Settings', path: '/account/settings', desc: 'Profile & preferences' },
  ];

  const isAdmin = currentUser?.roleType === 'ADMIN' || currentUser?.roleType === 'SUPER_ADMIN';

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">My Account</h1>
      <p className="text-muted text-sm mb-8">Welcome back, {currentUser?.firstName}!</p>

      {isAdmin && (
        <Link to="/admin/dashboard" className="inline-flex items-center gap-2 bg-primary hover:bg-secondary text-white px-6 py-3 rounded-xl font-medium transition-all text-sm mb-6">
          Admin Dashboard
        </Link>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link to="/cart" className="bg-[#0f172a] rounded-xl p-4 border border-white/5 text-center hover:border-primary/50 transition-all">
          <p className="text-2xl font-bold text-primary">{cartCount}</p>
          <p className="text-xs text-muted">Cart Items</p>
        </Link>
        <Link to="/account/wishlist" className="bg-[#0f172a] rounded-xl p-4 border border-white/5 text-center hover:border-primary/50 transition-all">
          <p className="text-2xl font-bold text-primary">{wishlistCount}</p>
          <p className="text-xs text-muted">Wishlist</p>
        </Link>
        <Link to="/account/orders" className="bg-[#0f172a] rounded-xl p-4 border border-white/5 text-center hover:border-primary/50 transition-all">
          <p className="text-2xl font-bold text-primary">{orderCount}</p>
          <p className="text-xs text-muted">Orders</p>
        </Link>
        <Link to="/account/addresses" className="bg-[#0f172a] rounded-xl p-4 border border-white/5 text-center hover:border-primary/50 transition-all">
          <p className="text-2xl font-bold text-primary">{addressCount}</p>
          <p className="text-xs text-muted">Addresses</p>
        </Link>
      </div>

      <div className="space-y-3">
        {menuItems.map(({ icon: Icon, label, path, desc }) => (
          <Link key={path} to={path} className="flex items-center gap-4 bg-[#0f172a] rounded-xl p-4 border border-white/5 hover:border-primary/50 transition-all group">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <Icon size={20} className="text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">{label}</p>
              <p className="text-xs text-muted">{desc}</p>
            </div>
            <ChevronRight size={18} className="text-muted group-hover:text-primary transition-colors" />
          </Link>
        ))}

        <button onClick={handleLogout} className="flex items-center gap-4 w-full bg-[#0f172a] rounded-xl p-4 border border-white/5 hover:border-red-500/50 transition-all group">
          <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
            <LogOut size={20} className="text-red-400" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-semibold text-red-400">Logout</p>
            <p className="text-xs text-muted">Sign out of your account</p>
          </div>
        </button>
      </div>
    </div>
  );
};

export default AccountOverview;
