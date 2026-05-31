import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Package, ChevronDown, ChevronUp, Truck, XCircle, ShoppingBag } from 'lucide-react';
import type { RootState, AppDispatch } from '../../app/store';
import { cancelOrder } from '../../features/order/orderSlice';
import type { Order, OrderStatus } from '../../features/order/orderTypes';
import toast from 'react-hot-toast';

const STATUS_STYLES: Record<OrderStatus, string> = {
  PENDING: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
  PROCESSING: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  SHIPPED: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  DELIVERED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  CANCELLED: 'bg-red-500/10 text-red-400 border-red-500/30',
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: 'Pending',
  PROCESSING: 'Processing',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

const OrderCard = ({ order }: { order: Order }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [expanded, setExpanded] = useState(false);

  const canCancel = order.status === 'PENDING' || order.status === 'PROCESSING';

  const handleCancel = () => {
    dispatch(cancelOrder(order.id));
    toast.success('Order cancelled');
  };

  return (
    <div className="bg-[#0f172a] rounded-2xl border border-white/5 overflow-hidden">
      <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
            <Package size={20} className="text-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white">{order.id}</p>
            <p className="text-xs text-muted">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <span className={`text-xs font-medium px-3 py-1 rounded-full border ${STATUS_STYLES[order.status]}`}>
            {STATUS_LABELS[order.status]}
          </span>
          <p className="text-sm font-bold text-primary">${order.total.toFixed(2)}</p>
          <button onClick={() => setExpanded(!expanded)} className="text-muted hover:text-white transition-colors p-1">
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="px-5 pb-5 border-t border-white/5 pt-4 space-y-4">
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="w-14 h-14 bg-background/50 rounded-xl p-1 shrink-0">
                  <img src={item.img} alt={item.name} className="w-full h-full object-contain mix-blend-screen" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{item.name}</p>
                  <p className="text-xs text-muted">Qty: {item.qty} × ${item.price.toFixed(2)}</p>
                </div>
                <p className="text-sm font-medium text-white">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>

          {order.trackingNumber && order.status !== 'CANCELLED' && (
            <div className="flex items-center gap-2 text-xs text-muted bg-background/50 rounded-lg px-3 py-2">
              <Truck size={14} className="text-primary" />
              Tracking: <span className="text-white font-mono">{order.trackingNumber}</span>
            </div>
          )}

          <div className="text-xs text-muted">
            <p className="font-medium text-white mb-1">Shipping to</p>
            <p>{order.shipping.firstName} {order.shipping.lastName}</p>
            <p>{order.shipping.address}, {order.shipping.city}, {order.shipping.state} {order.shipping.zip}</p>
          </div>

          <div className="flex gap-3 pt-2">
            {canCancel && (
              <button onClick={handleCancel} className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 border border-red-500/30 px-4 py-2 rounded-lg transition-colors">
                <XCircle size={14} /> Cancel Order
              </button>
            )}
            {order.status === 'DELIVERED' && (
              <Link to="/shop" className="flex items-center gap-2 text-xs text-primary hover:text-white border border-primary/30 px-4 py-2 rounded-lg transition-colors">
                <ShoppingBag size={14} /> Buy Again
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const MyOrders = () => {
  const orders = useSelector((state: RootState) => state.order.orders);
  const [filter, setFilter] = useState<'all' | OrderStatus>('all');

  const filtered = filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">My Orders</h1>
      <p className="text-muted text-sm mb-6">Track and manage your orders</p>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
        {(['all', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              filter === status ? 'bg-primary text-white' : 'bg-[#0f172a] text-muted border border-white/10 hover:text-white'
            }`}
          >
            {status === 'all' ? 'All Orders' : STATUS_LABELS[status]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-[#0f172a] rounded-2xl border border-white/5">
          <Package className="mx-auto text-primary mb-4" size={48} />
          <h2 className="text-lg font-bold text-white mb-2">No orders found</h2>
          <p className="text-muted text-sm mb-6">Start shopping to see your orders here.</p>
          <Link to="/shop" className="inline-block bg-primary hover:bg-secondary text-white px-8 py-3 rounded-full font-medium transition-all">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
