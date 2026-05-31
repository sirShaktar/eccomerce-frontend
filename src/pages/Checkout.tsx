import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { CreditCard, MapPin, Truck } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import type { RootState, AppDispatch } from '../app/store';
import { clearCart } from '../features/cart/cartSlice';
import { placeOrder } from '../features/order/orderSlice';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { items, total } = useSelector((state: RootState) => state.cart);
  const defaultAddress = useSelector((state: RootState) =>
    state.address.addresses.find((a) => a.isDefault) || state.address.addresses[0]
  );
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'USA',
    cardNumber: '', expiry: '', cvv: '',
  });
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (defaultAddress) {
      setForm((prev) => ({
        ...prev,
        firstName: defaultAddress.firstName,
        lastName: defaultAddress.lastName,
        phone: defaultAddress.phone,
        address: defaultAddress.street,
        city: defaultAddress.city,
        state: defaultAddress.state,
        zip: defaultAddress.zip,
        country: defaultAddress.country,
      }));
    }
  }, [defaultAddress]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(placeOrder({
      items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, img: i.img })),
      total,
      shipping: {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phone: form.phone,
        address: form.address,
        city: form.city,
        state: form.state,
        zip: form.zip,
        country: form.country,
      },
    }));
    dispatch(clearCart());
    toast.success('Order placed successfully!');
    navigate('/success');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <p className="text-muted mb-4">Your cart is empty.</p>
          <Link to="/shop" className="text-primary hover:text-white">Go to Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-white mb-8">Checkout</h1>

        <div className="flex items-center gap-4 mb-8 flex-wrap">
          {[
            { n: 1, label: 'Shipping', icon: MapPin },
            { n: 2, label: 'Payment', icon: CreditCard },
            { n: 3, label: 'Review', icon: Truck },
          ].map(({ n, label, icon: Icon }) => (
            <button
              key={n}
              onClick={() => setStep(n)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all ${step === n ? 'bg-primary/20 text-primary border border-primary/50' : 'text-muted hover:text-white'}`}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {step === 1 && (
              <div className="bg-[#0f172a] rounded-2xl p-6 border border-white/5 space-y-4">
                <h3 className="font-bold text-white mb-4">Shipping Information</h3>
                {defaultAddress && (
                  <p className="text-xs text-primary bg-primary/10 border border-primary/20 rounded-lg px-3 py-2">
                    Pre-filled from your default address. <Link to="/account/addresses" className="underline hover:text-white">Manage addresses</Link>
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" className="bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                  <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" className="bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                </div>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                <input name="address" value={form.address} onChange={handleChange} placeholder="Street Address" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <input name="city" value={form.city} onChange={handleChange} placeholder="City" className="bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                  <input name="state" value={form.state} onChange={handleChange} placeholder="State" className="bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                  <input name="zip" value={form.zip} onChange={handleChange} placeholder="ZIP" className="bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                </div>
                <button type="button" onClick={() => setStep(2)} className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-xl font-medium transition-all">
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="bg-[#0f172a] rounded-2xl p-6 border border-white/5 space-y-4">
                <h3 className="font-bold text-white mb-4">Payment Details</h3>
                <input name="cardNumber" value={form.cardNumber} onChange={handleChange} placeholder="Card Number" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                <div className="grid grid-cols-2 gap-4">
                  <input name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" className="bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                  <input name="cvv" value={form.cvv} onChange={handleChange} placeholder="CVV" className="bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50" required />
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(1)} className="border border-white/10 text-white px-8 py-3 rounded-xl font-medium hover:bg-white/5 transition-all">Back</button>
                  <button type="button" onClick={() => setStep(3)} className="bg-primary hover:bg-secondary text-white px-8 py-3 rounded-xl font-medium transition-all">Review Order</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-[#0f172a] rounded-2xl p-6 border border-white/5">
                <h3 className="font-bold text-white mb-4">Review Your Order</h3>
                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted">{item.name} × {item.qty}</span>
                      <span className="text-white">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(2)} className="border border-white/10 text-white px-8 py-3 rounded-xl font-medium hover:bg-white/5 transition-all">Back</button>
                  <button type="submit" className="flex-1 bg-primary hover:bg-secondary text-white py-3 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    Place Order — ${total.toFixed(2)}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="bg-[#0f172a] rounded-2xl p-6 border border-white/5 h-fit">
            <h3 className="font-bold text-white mb-4">Order Summary</h3>
            {items.map((item) => (
              <div key={item.id} className="flex gap-3 mb-3">
                <img src={item.img} alt={item.name} className="w-12 h-12 object-contain bg-background/50 rounded-lg p-1" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-white truncate">{item.name}</p>
                  <p className="text-xs text-muted">Qty: {item.qty}</p>
                </div>
                <p className="text-xs text-white font-medium">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}
            <div className="border-t border-white/5 pt-4 mt-4">
              <div className="flex justify-between text-white font-bold">
                <span>Total</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;
