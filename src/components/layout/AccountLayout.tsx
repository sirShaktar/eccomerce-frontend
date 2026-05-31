import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { User, Package, Heart, MapPin, Settings, ChevronLeft } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import type { RootState } from '../../app/store';

const navItems = [
  { icon: User, label: 'Overview', path: '/account' },
  { icon: Package, label: 'My Orders', path: '/account/orders' },
  { icon: Heart, label: 'Wishlist', path: '/account/wishlist' },
  { icon: MapPin, label: 'Addresses', path: '/account/addresses' },
  { icon: Settings, label: 'Settings', path: '/account/settings' },
];

const AccountLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const storedUser = localStorage.getItem('user');
  const currentUser = user || (storedUser ? JSON.parse(storedUser) : null);

  if (!isAuthenticated && !currentUser) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <User className="mx-auto text-primary mb-6" size={64} />
          <h1 className="text-2xl font-bold text-white mb-4">Sign in to your account</h1>
          <p className="text-muted text-sm mb-8">Access your orders, wishlist, addresses and settings.</p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/login" className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-medium transition-all">Sign In</Link>
            <Link to="/register" className="border border-white/10 text-white px-8 py-3 rounded-full font-medium hover:bg-white/5 transition-all">Register</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const isActive = (path: string) =>
    path === '/account' ? location.pathname === '/account' : location.pathname.startsWith(path);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="md:hidden flex items-center gap-1 text-sm text-muted hover:text-white mb-4 transition-colors"
        >
          <ChevronLeft size={18} /> Back
        </button>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 shrink-0">
            <div className="bg-[#0f172a] rounded-2xl p-5 border border-white/5 mb-4 lg:mb-0">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px]">
                  <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                    <User size={20} className="text-primary" />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{currentUser?.firstName} {currentUser?.lastName}</p>
                  <p className="text-xs text-muted truncate">{currentUser?.email}</p>
                </div>
              </div>

              <nav className="hidden lg:block space-y-1">
                {navItems.map(({ icon: Icon, label, path }) => (
                  <Link
                    key={path}
                    to={path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive(path)
                        ? 'bg-primary/20 text-primary border border-primary/30'
                        : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Icon size={18} />
                    {label}
                  </Link>
                ))}
              </nav>

              <div className="flex lg:hidden gap-2 overflow-x-auto pb-1">
                {navItems.map(({ icon: Icon, label, path }) => (
                  <Link
                    key={path}
                    to={path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                      isActive(path) ? 'bg-primary text-white' : 'bg-background text-muted border border-white/10'
                    }`}
                  >
                    <Icon size={14} />
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AccountLayout;
