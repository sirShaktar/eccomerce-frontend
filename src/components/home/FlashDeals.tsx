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
    <div className="w-full max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <h2 className="text-xl font-extrabold text-white flex items-center gap-1">
            Flash Deals <Zap className="text-amber-500 fill-amber-500" size={20} />
          </h2>
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-wider">Ends in</span>
            <CountdownTimer />
          </div>
        </div>
        <Link to="/shop" className="text-xs font-bold text-[#8b5cf6] hover:text-white transition-colors flex items-center gap-1">
          View All <span className="text-[10px]">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {dealProducts.map((product) => (
          <ProductCard key={product.id} product={product} showDiscount variant="deal" />
        ))}
      </div>
    </div>
  );
};

export default FlashDeals;
