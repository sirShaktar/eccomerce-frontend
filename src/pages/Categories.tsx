import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const categories = [
  { name: 'Electronics', count: 30, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop', desc: 'Phones, laptops, headphones & more' },
  { name: 'Fashion', count: 45, img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=400&auto=format&fit=crop', desc: 'Clothing, accessories & style' },
  { name: 'Footwear', count: 28, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400&auto=format&fit=crop', desc: 'Sneakers, boots & sandals' },
  { name: 'Watches', count: 18, img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=400&auto=format&fit=crop', desc: 'Smart watches & luxury timepieces' },
  { name: 'Bags', count: 22, img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=400&auto=format&fit=crop', desc: 'Backpacks, handbags & luggage' },
  { name: 'Beauty', count: 35, img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=400&auto=format&fit=crop', desc: 'Skincare, makeup & fragrance' },
];

const Categories = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-white mb-2">Shop By Category</h1>
        <p className="text-muted text-sm mb-8">Browse our curated collections</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${cat.name.toLowerCase()}`}
              className="group relative bg-[#0f172a] rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all hover:-translate-y-1 shadow-lg"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/60 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-1">{cat.name}</h3>
                <p className="text-xs text-muted mb-2">{cat.desc}</p>
                <span className="text-xs text-primary font-medium">{cat.count} Items →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Categories;
