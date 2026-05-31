import { Link } from 'react-router-dom';

const categories = [
  { 
    name: 'Electronics', 
    count: '30 items', 
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=300&auto=format&fit=crop' 
  },
  { 
    name: 'Fashion', 
    count: '45 items', 
    img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=300&auto=format&fit=crop' 
  },
  { 
    name: 'Footwear', 
    count: '28 items', 
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=300&auto=format&fit=crop' 
  },
  { 
    name: 'Watches', 
    count: '18 items', 
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=300&auto=format&fit=crop' 
  },
  { 
    name: 'Beauty', 
    count: '36 items', 
    img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=300&auto=format&fit=crop' 
  },
  { 
    name: 'Accessories', 
    count: '22 items', 
    img: 'https://images.unsplash.com/photo-1572635196233-1594f4753f5e?q=80&w=300&auto=format&fit=crop' 
  },
];

const ShopByCategory = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-extrabold text-white">Shop By Category</h2>
        <Link to="/categories" className="text-xs font-bold text-[#8b5cf6] hover:text-white transition-colors flex items-center gap-1">
          View All <span className="text-[10px]">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
        {categories.map((cat, idx) => (
          <Link 
            key={idx} 
            to={`/shop?category=${cat.name.toLowerCase()}`}
            className="group flex flex-col items-center bg-[#090d1a]/60 hover:bg-[#0b0f19] rounded-2xl p-5 border border-white/5 hover:border-[#8b5cf6]/40 transition-all duration-300 shadow-xl hover:-translate-y-1"
          >
            <div className="w-20 h-20 mb-4 bg-[#050816]/40 rounded-xl overflow-hidden flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-300">
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="max-w-full max-h-full object-contain mix-blend-screen brightness-110"
              />
            </div>
            <h3 className="text-xs font-extrabold text-white mb-1 group-hover:text-[#8b5cf6] transition-colors">{cat.name}</h3>
            <p className="text-[9px] text-gray-500 font-semibold">{cat.count}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ShopByCategory;
