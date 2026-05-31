import { ShoppingCart, X, Trash2, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateQuantity } from '../../features/cart/cartSlice';
import type { RootState, AppDispatch } from '../../app/store';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, total } = useSelector((state: RootState) => state.cart);
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity" onClick={onClose} />
      )}

      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-background border-l border-white/10 z-50 transform transition-transform duration-300 ease-in-out flex flex-col shadow-2xl ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3 text-white">
            <ShoppingCart className="text-primary" />
            <h2 className="text-xl font-bold">Your Cart</h2>
            {itemCount > 0 && (
              <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">{itemCount}</span>
            )}
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart className="mx-auto text-muted mb-4" size={48} />
              <p className="text-muted text-sm">Your cart is empty</p>
              <Link to="/shop" onClick={onClose} className="inline-block mt-4 text-primary text-sm hover:text-white transition-colors">
                Start Shopping
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 bg-[#0f172a] p-3 rounded-2xl border border-white/5">
                <div className="w-20 h-20 bg-background/50 rounded-xl flex items-center justify-center p-2 shrink-0">
                  <img src={item.img} alt={item.name} className="w-full h-full object-contain mix-blend-screen" />
                </div>
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <h3 className="text-sm font-semibold text-white line-clamp-1">{item.name}</h3>
                    <p className="text-primary font-bold text-sm">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3 bg-background rounded-lg border border-white/5 px-2 py-1">
                      <button onClick={() => dispatch(updateQuantity({ id: item.id, qty: Math.max(1, item.qty - 1) }))} className="text-gray-400 hover:text-white"><Minus size={14} /></button>
                      <span className="text-xs text-white font-medium w-4 text-center">{item.qty}</span>
                      <button onClick={() => dispatch(updateQuantity({ id: item.id, qty: item.qty + 1 }))} className="text-gray-400 hover:text-white"><Plus size={14} /></button>
                    </div>
                    <button onClick={() => dispatch(removeFromCart(item.id))} className="text-red-500/70 hover:text-red-500 p-1">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-[#0f172a]/50">
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-gray-400">
                <span>Subtotal</span>
                <span className="text-white font-medium">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-400">
                <span>Shipping</span>
                <span className="text-green-400 font-medium">Free</span>
              </div>
              <div className="flex justify-between text-lg text-white font-bold pt-3 border-t border-white/5">
                <span>Total</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
            <Link to="/checkout" onClick={onClose} className="w-full bg-primary hover:bg-secondary text-white py-4 rounded-xl font-bold flex items-center justify-center transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)]">
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
