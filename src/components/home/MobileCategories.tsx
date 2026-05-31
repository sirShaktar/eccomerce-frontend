import { Link } from 'react-router-dom';

const mobileCategories = [
  { name: 'Electronics', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=100&auto=format&fit=crop' },
  { name: 'Fashion', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=100&auto=format&fit=crop' },
  { name: 'Footwear', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=100&auto=format&fit=crop' },
  { name: 'Watches', img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=100&auto=format&fit=crop' },
];

const MobileCategories = () => {
  return (
    <div className="md:hidden w-full max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-lg font-bold text-white mb-4">Top Categories</h2>
      <div className="flex items-center gap-4 overflow-x-auto pb-2">
        {mobileCategories.map((cat) => (
          <Link
            key={cat.name}
            to={`/shop?category=${cat.name.toLowerCase()}`}
            className="flex flex-col items-center gap-2 shrink-0"
          >
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/30 bg-[#0f172a] p-0.5">
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover rounded-full" />
            </div>
            <span className="text-[10px] text-muted font-medium">{cat.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MobileCategories;
