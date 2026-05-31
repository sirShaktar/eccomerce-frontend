import { Zap } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ProductCard from '../components/common/ProductCard';
import CountdownTimer from '../components/common/CountdownTimer';
import { FLASH_DEALS } from '../data/mockProducts';

const Deals = () => {
  const dealProducts = FLASH_DEALS.map((d) => ({
    id: d.id,
    title: d.name,
    price: d.oldPrice,
    discountPrice: d.price,
    images: [{ url: d.img }],
    rating: d.rating,
    reviews: d.reviews,
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-2 mb-2">
              Flash Deals <Zap className="text-yellow-500" fill="currentColor" size={28} />
            </h1>
            <p className="text-muted text-sm">Limited time offers — grab them before they're gone!</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-muted text-sm">Ends in</span>
            <CountdownTimer />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {dealProducts.map((product) => (
            <ProductCard key={product.id} product={product} showDiscount variant="deal" />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Deals;
