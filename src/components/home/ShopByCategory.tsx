import { Link } from 'react-router-dom';

const categories = [
  { name: 'Electronics', count: '30 Items', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=300&auto=format&fit=crop' },
  { name: 'Fashion', count: '45 Items', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=300&auto=format&fit=crop' },
  { name: 'Footwear', count: '28 Items', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=300&auto=format&fit=crop' },
  { name: 'Watches', count: '18 Items', img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=300&auto=format&fit=crop' },
  { name: 'Bags', count: '22 Items', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=300&auto=format&fit=crop' },
  { name: 'Beauty', count: '35 Items', img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=300&auto=format&fit=crop' },
];

const ShopByCategory = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white">Shop By Category</h2>
        <Link to="/categories" className="text-sm text-primary hover:text-white transition-colors flex items-center gap-1">
          View All <span className="text-xs">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((cat, idx) => (
          <Link 
            key={idx} 
            to={`/category/${cat.name.toLowerCase()}`}
            className="group flex flex-col items-center bg-[#0f172a] rounded-2xl p-6 border border-white/5 hover:border-primary/50 transition-all hover:-translate-y-1 shadow-lg hover:shadow-[0_10px_20px_rgba(139,92,246,0.1)] cursor-pointer"
          >
            <div className="w-20 h-20 mb-4 rounded-full overflow-hidden bg-background">
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 mix-blend-screen"
              />
            </div>
            <h3 className="text-sm font-semibold text-white mb-1">{cat.name}</h3>
            <p className="text-[10px] text-muted">{cat.count}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ShopByCategory;
