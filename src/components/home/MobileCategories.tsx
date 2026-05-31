import { Link } from 'react-router-dom';

const mobileCategories = [
  { name: 'Electronics', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=150&auto=format&fit=crop' },
  { name: 'Fashion', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=150&auto=format&fit=crop' },
  { name: 'Footwear', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=150&auto=format&fit=crop' },
  { name: 'Watches', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=150&auto=format&fit=crop' },
];

const MobileCategories = () => {
  return (
    <div className="md:hidden w-full px-6 py-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-extrabold text-white uppercase tracking-wider">Top Categories</h2>
        <Link to="/categories" className="text-[10px] font-bold text-[#8b5cf6] hover:text-white transition-colors">
          View All
        </Link>
      </div>
      <div className="flex items-center gap-5 overflow-x-auto no-scrollbar pb-2">
        {mobileCategories.map((cat) => (
          <Link
            key={cat.name}
            to={`/shop?category=${cat.name.toLowerCase()}`}
            className="flex flex-col items-center gap-2 shrink-0 group"
          >
            <div className="w-14 h-14 rounded-full overflow-hidden border border-white/10 bg-[#090d1a] p-1.5 group-hover:border-[#8b5cf6]/40 transition-colors flex items-center justify-center">
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="max-w-full max-h-full object-contain rounded-full mix-blend-screen brightness-110" 
              />
            </div>
            <span className="text-[9px] text-gray-500 font-extrabold uppercase tracking-wider group-hover:text-white transition-colors">{cat.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MobileCategories;
