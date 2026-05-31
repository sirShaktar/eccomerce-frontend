import { Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, Package } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const Success = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-lg mx-auto px-6 py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} className="text-green-400" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">Order Placed Successfully!</h1>
        <p className="text-muted mb-8">Thank you for your purchase. You will receive a confirmation email shortly.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/account/orders" className="flex items-center gap-2 bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-medium transition-all">
            <Package size={18} /> View My Orders
          </Link>
          <Link to="/shop" className="flex items-center gap-2 border border-white/10 text-white px-8 py-3 rounded-full font-medium hover:bg-white/5 transition-all">
            <ShoppingBag size={18} /> Continue Shopping
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Success;
