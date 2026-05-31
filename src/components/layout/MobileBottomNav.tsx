import { Home, Grid, Heart, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const MobileBottomNav = () => {
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/', match: (p: string) => p === '/' },
    { icon: Grid, label: 'Shop', path: '/shop', match: (p: string) => p.startsWith('/shop') || p.startsWith('/product') },
    { icon: Heart, label: 'Wishlist', path: '/account/wishlist', match: (p: string) => p.includes('/wishlist') },
    { icon: User, label: 'Account', path: '/account', match: (p: string) => p === '/account' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#050816]/95 backdrop-blur-md border-t border-white/10 px-6 py-3">
      <div className="flex items-center justify-between">
        {navItems.map((item, idx) => {
          const isActive = item.match(location.pathname);
          return (
            <Link
              key={idx}
              to={item.path}
              className={`flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-gray-400 hover:text-white'} transition-colors`}
            >
              <item.icon size={20} fill={isActive ? 'currentColor' : 'none'} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileBottomNav;
