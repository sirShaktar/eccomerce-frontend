import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import CountdownTimer from '../common/CountdownTimer';
import ProductCard from '../common/ProductCard';
import { FLASH_DEALS } from '../../data/mockProducts';

const FlashDeals = () => {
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
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            Flash Deals <Zap className="text-yellow-500" fill="currentColor" size={24} />
          </h2>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted text-xs">Ends in</span>
            <CountdownTimer />
          </div>
        </div>
        <Link to="/deals" className="text-sm text-primary hover:text-white transition-colors flex items-center gap-1">
          View All <span className="text-xs">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {dealProducts.map((product) => (
          <ProductCard key={product.id} product={product} showDiscount variant="deal" />
        ))}
      </div>
    </div>
  );
};

export default FlashDeals;
