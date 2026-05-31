import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { removeFromCart, updateQuantity } from '../features/cart/cartSlice';
import type { RootState, AppDispatch } from '../app/store';

const Cart = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, total } = useSelector((state: RootState) => state.cart);
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <ShoppingBag className="mx-auto text-primary mb-6" size={64} />
          <h1 className="text-2xl font-bold text-white mb-4">Your cart is empty</h1>
          <p className="text-muted mb-8">Looks like you haven't added anything yet.</p>
          <Link to="/shop" className="inline-flex items-center gap-2 bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-medium transition-all">
            <ArrowLeft size={18} /> Continue Shopping
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-2">Shopping Cart</h1>
        <p className="text-muted text-sm mb-8">{itemCount} item{itemCount !== 1 ? 's' : ''} in your cart</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 bg-[#0f172a] p-4 rounded-2xl border border-white/5">
                <div className="w-24 h-24 bg-background/50 rounded-xl flex items-center justify-center p-2 shrink-0">
                  <img src={item.img} alt={item.name} className="w-full h-full object-contain mix-blend-screen" />
                </div>
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <h3 className="text-sm font-semibold text-white">{item.name}</h3>
                    <p className="text-primary font-bold mt-1">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-3 bg-background rounded-lg border border-white/5 px-2 py-1">
                      <button onClick={() => dispatch(updateQuantity({ id: item.id, qty: Math.max(1, item.qty - 1) }))} className="text-gray-400 hover:text-white"><Minus size={14} /></button>
                      <span className="text-xs text-white font-medium w-6 text-center">{item.qty}</span>
                      <button onClick={() => dispatch(updateQuantity({ id: item.id, qty: item.qty + 1 }))} className="text-gray-400 hover:text-white"><Plus size={14} /></button>
                    </div>
                    <button onClick={() => dispatch(removeFromCart(item.id))} className="text-red-500/70 hover:text-red-500 p-2">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <p className="text-white font-bold hidden sm:block">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#0f172a] rounded-2xl p-6 border border-white/5 h-fit sticky top-24">
            <h3 className="font-bold text-white mb-6">Order Summary</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-muted">
                <span>Subtotal</span>
                <span className="text-white">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-muted">
                <span>Shipping</span>
                <span className="text-green-400">Free</span>
              </div>
              <div className="flex justify-between text-lg text-white font-bold pt-3 border-t border-white/5">
                <span>Total</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
            <Link to="/checkout" className="block w-full bg-primary hover:bg-secondary text-white py-4 rounded-xl font-bold text-center transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)]">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
