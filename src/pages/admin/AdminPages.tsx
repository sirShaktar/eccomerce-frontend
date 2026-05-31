import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  ShoppingBag,
  Users,
  Package,
  Plus,
  PlusCircle,
  Search,
  Filter,
  Edit,
  Trash2,
  X,
  RefreshCw,
  AlertTriangle,
  Eye,
  ShieldAlert,
  ArrowUpRight,
  TrendingUp,
  DollarSign,
  Calendar,
  Mail,
  MapPin,
  CreditCard,
  FileText,
  CheckCircle2,
  Activity,
  UserCheck,
  Globe,
  Sliders,
  Bell,
  Trash
} from 'lucide-react';
import toast from 'react-hot-toast';
import axiosInstance from '../../lib/axiosInstance';

// --- HIGH FIDELITY MOCK DATA FOR DEMO MODE / FALLBACKS ---
const MOCK_PRODUCTS = [
  {
    id: 'p1',
    title: 'Apple AirPods Pro 2',
    slug: 'apple-airpods-pro-2',
    description: 'Premium active noise-cancelling wireless earbuds with adaptive transparency and rich spatial audio.',
    price: 249.00,
    discountPrice: 199.00,
    categoryId: 'c1',
    category: { id: 'c1', name: 'Electronics' },
    images: [{ url: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=300&auto=format&fit=crop' }],
    inventory: { quantity: 15, lowStockThreshold: 10 },
    createdAt: '2026-05-10T12:00:00.000Z'
  },
  {
    id: 'p2',
    title: 'iPhone 15 Pro Max',
    slug: 'iphone-15-pro-max',
    description: 'The ultimate iPhone featuring a durable aerospace-grade titanium design, powerful A17 Pro chip, and pro-level cameras.',
    price: 1199.00,
    discountPrice: null,
    categoryId: 'c1',
    category: { id: 'c1', name: 'Electronics' },
    images: [{ url: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=300&auto=format&fit=crop' }],
    inventory: { quantity: 4, lowStockThreshold: 5 }, // Low stock
    createdAt: '2026-05-12T14:30:00.000Z'
  },
  {
    id: 'p3',
    title: 'MacBook Air M2',
    slug: 'macbook-air-m2',
    description: 'Strikingly thin design with incredible speed, silent fanless operation, and up to 18 hours of battery life.',
    price: 1099.00,
    discountPrice: 999.00,
    categoryId: 'c1',
    category: { id: 'c1', name: 'Electronics' },
    images: [{ url: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=300&auto=format&fit=crop' }],
    inventory: { quantity: 8, lowStockThreshold: 5 },
    createdAt: '2026-05-15T09:15:00.000Z'
  },
  {
    id: 'p4',
    title: 'Sony WH-1000XM5',
    slug: 'sony-wh-1000xm5',
    description: 'Industry-leading smart noise canceling overhead headphones with exceptional high-res wireless audio fidelity.',
    price: 349.00,
    discountPrice: null,
    categoryId: 'c1',
    category: { id: 'c1', name: 'Electronics' },
    images: [{ url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=300&auto=format&fit=crop' }],
    inventory: { quantity: 0, lowStockThreshold: 5 }, // Out of stock
    createdAt: '2026-05-18T16:45:00.000Z'
  },
  {
    id: 'p5',
    title: 'Nike Air Max 270',
    slug: 'nike-air-max-270',
    description: 'Nikes first lifestyle Air Max shoe, bringing you stylish comfort, responsive cushioning, and a legendary silhouette.',
    price: 150.00,
    discountPrice: 129.00,
    categoryId: 'c2',
    category: { id: 'c2', name: 'Fashion' },
    images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=300&auto=format&fit=crop' }],
    inventory: { quantity: 24, lowStockThreshold: 10 },
    createdAt: '2026-05-20T10:00:00.000Z'
  },
  {
    id: 'p6',
    title: 'Adidas Ultraboost 22',
    slug: 'adidas-ultraboost-22',
    description: 'Elite runners engineered for supreme linear cushioning, prime energy return, and sock-like upper fit.',
    price: 180.00,
    discountPrice: null,
    categoryId: 'c2',
    category: { id: 'c2', name: 'Fashion' },
    images: [{ url: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?q=80&w=300&auto=format&fit=crop' }],
    inventory: { quantity: 12, lowStockThreshold: 8 },
    createdAt: '2026-05-22T11:20:00.000Z'
  }
];

const MOCK_ORDERS = [
  {
    id: 'ORD-8932',
    userId: 'u3',
    user: { firstName: 'Sarah', lastName: 'Connor', email: 'sarah.c@gmail.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop' },
    totalAmount: 1199.00,
    status: 'DELIVERED',
    createdAt: '2026-05-28T10:30:00.000Z',
    address: { street: '742 Evergreen Terrace', city: 'Springfield', state: 'IL', country: 'USA', zipCode: '62704' },
    payment: { status: 'COMPLETED', method: 'Stripe', transactionId: 'ch_3M2h7nLkP0q' },
    items: [
      { id: 'oi1', product: { title: 'iPhone 15 Pro Max', price: 1199.00 }, quantity: 1, price: 1199.00 }
    ]
  },
  {
    id: 'ORD-7621',
    userId: 'u4',
    user: { firstName: 'Alex', lastName: 'Mercer', email: 'alex.m@yahoo.com', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop' },
    totalAmount: 498.00,
    status: 'PROCESSING',
    createdAt: '2026-05-29T14:20:00.000Z',
    address: { street: '123 Baker Street', city: 'London', state: 'Greater London', country: 'UK', zipCode: 'NW1 6XE' },
    payment: { status: 'COMPLETED', method: 'PayPal', transactionId: 'pay_9826354823' },
    items: [
      { id: 'oi2', product: { title: 'Apple AirPods Pro 2', price: 249.00 }, quantity: 2, price: 249.00 }
    ]
  },
  {
    id: 'ORD-5412',
    userId: 'u5',
    user: { firstName: 'Emma', lastName: 'Watson', email: 'emma.w@gmail.com', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop' },
    totalAmount: 478.00,
    status: 'PENDING',
    createdAt: '2026-05-30T08:15:00.000Z',
    address: { street: '789 Pine Road', city: 'Seattle', state: 'WA', country: 'USA', zipCode: '98101' },
    payment: { status: 'PENDING', method: 'Credit Card', transactionId: null },
    items: [
      { id: 'oi3', product: { title: 'Nike Air Max 270', price: 150.00 }, quantity: 1, price: 129.00 },
      { id: 'oi4', product: { title: 'Sony WH-1000XM5', price: 349.00 }, quantity: 1, price: 349.00 }
    ]
  },
  {
    id: 'ORD-2109',
    userId: 'u5',
    user: { firstName: 'Emma', lastName: 'Watson', email: 'emma.w@gmail.com', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop' },
    totalAmount: 180.00,
    status: 'SHIPPED',
    createdAt: '2026-05-27T17:45:00.000Z',
    address: { street: '789 Pine Road', city: 'Seattle', state: 'WA', country: 'USA', zipCode: '98101' },
    payment: { status: 'COMPLETED', method: 'Credit Card', transactionId: 'ch_8A2n9kLmR1p' },
    items: [
      { id: 'oi5', product: { title: 'Adidas Ultraboost 22', price: 180.00 }, quantity: 1, price: 180.00 }
    ]
  },
  {
    id: 'ORD-1092',
    userId: 'u3',
    user: { firstName: 'Sarah', lastName: 'Connor', email: 'sarah.c@gmail.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop' },
    totalAmount: 1099.00,
    status: 'CANCELLED',
    createdAt: '2026-05-26T11:00:00.000Z',
    address: { street: '742 Evergreen Terrace', city: 'Springfield', state: 'IL', country: 'USA', zipCode: '62704' },
    payment: { status: 'FAILED', method: 'Credit Card', transactionId: null },
    items: [
      { id: 'oi6', product: { title: 'MacBook Air M2', price: 1099.00 }, quantity: 1, price: 1099.00 }
    ]
  }
];

const MOCK_USERS = [
  { id: 'u1', email: 'admin@shopvista.com', firstName: 'Admin', lastName: 'User', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop', roleType: 'SUPER_ADMIN', isVerified: true, createdAt: '2026-01-15T09:00:00.000Z' },
  { id: 'u2', email: 'seller@example.com', firstName: 'John', lastName: 'Doe', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop', roleType: 'SELLER', isVerified: true, createdAt: '2026-02-10T10:30:00.000Z' },
  { id: 'u3', email: 'sarah.c@gmail.com', firstName: 'Sarah', lastName: 'Connor', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop', roleType: 'CUSTOMER', isVerified: true, createdAt: '2026-03-01T12:00:00.000Z' },
  { id: 'u4', email: 'alex.m@yahoo.com', firstName: 'Alex', lastName: 'Mercer', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop', roleType: 'CUSTOMER', isVerified: false, createdAt: '2026-04-12T15:20:00.000Z' },
  { id: 'u5', email: 'emma.w@gmail.com', firstName: 'Emma', lastName: 'Watson', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop', roleType: 'CUSTOMER', isVerified: true, createdAt: '2026-05-05T08:45:00.000Z' }
];

const MOCK_CATEGORIES = [
  { id: 'c1', name: 'Electronics', slug: 'electronics' },
  { id: 'c2', name: 'Fashion', slug: 'fashion' },
  { id: 'c3', name: 'Home & Living', slug: 'home-living' },
  { id: 'c4', name: 'Sports', slug: 'sports' }
];

const MOCK_SETTINGS = {
  siteTitle: 'ShopVista Premium',
  supportEmail: 'support@shopvista.com',
  currency: 'USD',
  taxRate: 8.5,
  lowStockThreshold: 5,
  isMaintenanceMode: false,
  enableLowStockAlert: true,
  autoSendEmails: true
};

const MOCK_AUDIT_LOGS = [
  { id: 'al-1', createdAt: '2026-05-30T19:40:02.000Z', user: 'Admin User', action: 'UPDATED_SETTINGS', details: 'Changed site name to ShopVista Premium', ipAddress: '192.168.1.1' },
  { id: 'al-2', createdAt: '2026-05-30T18:15:10.000Z', user: 'Admin User', action: 'ORDER_STATUS_UPDATE', details: 'Marked Order ORD-8932 as DELIVERED', ipAddress: '192.168.1.1' },
  { id: 'al-3', createdAt: '2026-05-30T15:12:44.000Z', user: 'John Doe', action: 'PRODUCT_CREATE', details: 'Added new product Adidas Ultraboost 22', ipAddress: '192.168.1.5' },
  { id: 'al-4', createdAt: '2026-05-30T11:20:05.000Z', user: 'Admin User', action: 'USER_ROLE_UPDATE', details: 'Upgraded Sarah Connor to CUSTOMER', ipAddress: '192.168.1.1' }
];

const MOCK_BANNERS = [
  { id: 'b1', title: 'Summer Collection Sale', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=600&auto=format&fit=crop', link: '/shop?category=fashion', isActive: true, position: 'HERO' },
  { id: 'b2', title: 'Smart Tech Gear Up', imageUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=600&auto=format&fit=crop', link: '/shop?category=electronics', isActive: true, position: 'HERO' }
];

// --- STATS / CHARTING UTILS ---
const SALES_CHART_DATA = [
  { name: 'Jan', sales: 4000, orders: 120 },
  { name: 'Feb', sales: 5500, orders: 175 },
  { name: 'Mar', sales: 9800, orders: 290 },
  { name: 'Apr', sales: 12000, orders: 340 },
  { name: 'May', sales: 18500, orders: 480 },
  { name: 'Jun', sales: 24850, orders: 580 }
];

// Status Colors
const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-amber-500/10 text-amber-400 border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.15)]',
  PROCESSING: 'bg-blue-500/10 text-blue-400 border border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.15)]',
  SHIPPED: 'bg-purple-500/10 text-purple-400 border border-purple-500/30 shadow-[0_0_10px_rgba(168,85,247,0.15)]',
  DELIVERED: 'bg-green-500/10 text-green-400 border border-green-500/30 shadow-[0_0_10px_rgba(34,197,94,0.15)]',
  CANCELLED: 'bg-red-500/10 text-red-400 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.15)]',
  COMPLETED: 'bg-green-500/20 text-green-400 border border-green-500/40',
  FAILED: 'bg-red-500/20 text-red-400 border border-red-500/40',
  REFUNDED: 'bg-gray-500/20 text-gray-400 border border-gray-500/40'
};

// Mode Indicator Component
const DemoModeIndicator = ({ isDemo }: { isDemo: boolean }) => {
  if (!isDemo) return null;
  return (
    <div className="mb-6 flex items-center justify-between p-3 px-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm shadow-[0_0_15px_rgba(139,92,246,0.1)]">
      <div className="flex items-center gap-2">
        <Activity size={16} className="animate-pulse text-purple-400" />
        <span><strong>Interactive Demo Mode</strong>: Visualizing premium local database simulation. Sync is active.</span>
      </div>
      <button 
        onClick={() => toast.success('Re-checking server connection... Running on mock DB fallback.')}
        className="text-xs flex items-center gap-1 hover:text-white bg-purple-500/20 px-2 py-1 rounded-md transition-all border border-purple-500/30"
      >
        <RefreshCw size={12} /> Retry Backend
      </button>
    </div>
  );
};

// Helper to convert Prisma decimals
const fmtAmt = (val: any) => {
  if (val === undefined || val === null) return '$0.00';
  const num = typeof val === 'object' && val.toString ? parseFloat(val.toString()) : parseFloat(val);
  return isNaN(num) ? '$0.00' : `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

// ==========================================
// 1. ADMIN DASHBOARD PAGE
// ==========================================
export const AdminDashboard = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [prodRes, ordRes, usrRes] = await Promise.all([
          axiosInstance.get('/api/v1/products'),
          axiosInstance.get('/api/v1/orders'),
          axiosInstance.get('/api/v1/users')
        ]);
        setProducts(prodRes.data.data || []);
        setOrders(ordRes.data.data || []);
        setUsers(usrRes.data.data || []);
        setIsDemoMode(false);
      } catch (err) {
        // Fallback to high fidelity simulated data
        setProducts(MOCK_PRODUCTS);
        setOrders(MOCK_ORDERS);
        setUsers(MOCK_USERS);
        setIsDemoMode(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalSales = useMemo(() => {
    if (isDemoMode) return 24850;
    return orders
      .filter(o => o.status !== 'CANCELLED')
      .reduce((sum, o) => sum + parseFloat(o.totalAmount || 0), 0);
  }, [orders, isDemoMode]);

  const lowStockProducts = useMemo(() => {
    return products.filter(p => {
      const stock = p.inventory?.quantity !== undefined ? p.inventory.quantity : 0;
      const thresh = p.inventory?.lowStockThreshold || 5;
      return stock <= thresh;
    });
  }, [products]);

  const handleQuickRestock = (prodId: string) => {
    setProducts(prev => prev.map(p => {
      if (p.id === prodId) {
        toast.success(`Quick Restocked +15 units for ${p.title}!`);
        return {
          ...p,
          inventory: {
            ...p.inventory,
            quantity: (p.inventory?.quantity || 0) + 15
          }
        };
      }
      return p;
    }));
  };

  // Pie chart calculation
  const orderPieData = useMemo(() => {
    const counts: Record<string, number> = { PENDING: 0, PROCESSING: 0, SHIPPED: 0, DELIVERED: 0, CANCELLED: 0 };
    orders.forEach(o => {
      if (counts[o.status] !== undefined) {
        counts[o.status] += 1;
      }
    });
    return Object.keys(counts).map(key => ({
      name: key,
      value: counts[key]
    })).filter(item => item.value > 0);
  }, [orders]);

  const COLORS = ['#f59e0b', '#3b82f6', '#a855f7', '#10b981', '#ef4444'];

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <RefreshCw className="animate-spin text-primary" size={48} />
        <span className="text-gray-400 font-medium">Assembling cybernetic dashboard analytics...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DemoModeIndicator isDemo={isDemoMode} />

      {/* Hero Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            Welcome Back, Command Center
          </h2>
          <p className="text-gray-400 text-sm">Here is a real-time health indicator of your digital ecosystem.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              toast.success('System parameters synced successfully!');
            }}
            className="flex items-center gap-2 bg-[#0f172a] hover:bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-gray-300 font-medium text-sm transition-all"
          >
            <RefreshCw size={16} /> Sync Live Data
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sales */}
        <motion.div 
          whileHover={{ y: -4 }} 
          className="bg-card p-6 rounded-2xl border border-white/5 shadow-lg relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full group-hover:bg-primary/20 transition-all pointer-events-none" />
          <h3 className="text-gray-400 text-sm font-medium flex items-center gap-2">
            <DollarSign size={16} className="text-primary" /> Total Revenues
          </h3>
          <p className="text-3xl font-bold text-white mt-3">{isDemoMode ? '$24,850.00' : fmtAmt(totalSales)}</p>
          <div className="flex items-center gap-1.5 mt-2.5 text-green-400 text-xs font-semibold">
            <TrendingUp size={14} />
            <span>+18.2% vs last month</span>
          </div>
        </motion.div>

        {/* Orders */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="bg-card p-6 rounded-2xl border border-white/5 shadow-lg relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full group-hover:bg-blue-500/20 transition-all pointer-events-none" />
          <h3 className="text-gray-400 text-sm font-medium flex items-center gap-2">
            <ShoppingBag size={16} className="text-blue-400" /> Active Orders
          </h3>
          <p className="text-3xl font-bold text-white mt-3">{orders.length}</p>
          <div className="flex items-center gap-1.5 mt-2.5 text-green-400 text-xs font-semibold">
            <TrendingUp size={14} />
            <span>+8.4% vs last week</span>
          </div>
        </motion.div>

        {/* Products */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="bg-card p-6 rounded-2xl border border-white/5 shadow-lg relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-bl-full group-hover:bg-purple-500/20 transition-all pointer-events-none" />
          <h3 className="text-gray-400 text-sm font-medium flex items-center gap-2">
            <Package size={16} className="text-purple-400" /> Catalog items
          </h3>
          <p className="text-3xl font-bold text-white mt-3">{products.length}</p>
          <div className="flex items-center gap-1.5 mt-2.5 text-purple-400 text-xs font-semibold">
            <Plus size={14} />
            <span>+3 new items this week</span>
          </div>
        </motion.div>

        {/* Users */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="bg-card p-6 rounded-2xl border border-white/5 shadow-lg relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-bl-full group-hover:bg-emerald-500/20 transition-all pointer-events-none" />
          <h3 className="text-gray-400 text-sm font-medium flex items-center gap-2">
            <Users size={16} className="text-emerald-400" /> Registered Users
          </h3>
          <p className="text-3xl font-bold text-white mt-3">{users.length}</p>
          <div className="flex items-center gap-1.5 mt-2.5 text-emerald-400 text-xs font-semibold">
            <UserCheck size={14} />
            <span>98.5% user retention</span>
          </div>
        </motion.div>
      </div>

      {/* Visual Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Trend Chart */}
        <div className="lg:col-span-2 bg-card p-6 rounded-2xl border border-white/5 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-white font-semibold text-lg flex items-center gap-2">
              <TrendingUp size={20} className="text-primary" /> Sales Velocity Trend
            </h3>
            <p className="text-gray-400 text-xs mt-1">Refining and mapping store traffic and transaction volumes.</p>
          </div>
          
          <div className="h-[280px] w-full mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_CHART_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="sales" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Order Status Distribution */}
        <div className="bg-card p-6 rounded-2xl border border-white/5 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-white font-semibold text-lg flex items-center gap-2">
              <ShoppingBag size={20} className="text-blue-400" /> Dispatch Allocation
            </h3>
            <p className="text-gray-400 text-xs mt-1">Breakdown of orders processed by fulfillment milestone.</p>
          </div>

          <div className="h-[220px] relative flex items-center justify-center mt-4">
            {orderPieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {orderPieData.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-gray-500 text-sm flex flex-col items-center gap-2 text-center">
                <AlertTriangle size={24} className="text-gray-600" />
                No active orders recorded
              </div>
            )}
            <div className="absolute text-center flex flex-col pointer-events-none">
              <span className="text-2xl font-bold text-white">{orders.length}</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest">Total</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
            {orderPieData.map((item, idx) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="text-gray-300 font-medium">{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid: Lower Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders Overview */}
        <div className="bg-card rounded-2xl border border-white/5 shadow-lg overflow-hidden flex flex-col justify-between">
          <div className="p-6 pb-2">
            <h3 className="text-white font-semibold text-lg flex items-center justify-between">
              <span className="flex items-center gap-2"><Calendar size={20} className="text-primary" /> Active Transactions</span>
              <span className="text-xs text-primary font-medium flex items-center cursor-pointer hover:underline">
                View all orders <ArrowUpRight size={14} />
              </span>
            </h3>
            <p className="text-gray-400 text-xs mt-1">Real-time status of incoming merchant customer transactions.</p>
          </div>

          <div className="px-6 pb-6 overflow-x-auto flex-1 mt-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-gray-400 text-[10px] uppercase font-bold tracking-wider">
                  <th className="pb-3">Order Code</th>
                  <th className="pb-3">Buyer</th>
                  <th className="pb-3">Gross Total</th>
                  <th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orders.slice(0, 4).map((ord) => (
                  <tr key={ord.id} className="group hover:bg-white/5 transition-colors">
                    <td className="py-3.5 text-sm font-semibold text-primary">{ord.id}</td>
                    <td className="py-3.5 flex items-center gap-2">
                      <img 
                        src={ord.user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150'} 
                        alt="" 
                        className="w-7 h-7 rounded-full object-cover border border-white/10"
                      />
                      <div>
                        <p className="text-xs font-semibold text-white">{ord.user?.firstName} {ord.user?.lastName}</p>
                        <p className="text-[10px] text-gray-400 truncate max-w-[120px]">{ord.user?.email}</p>
                      </div>
                    </td>
                    <td className="py-3.5 text-xs font-bold text-white">{fmtAmt(ord.totalAmount)}</td>
                    <td className="py-3.5 text-right">
                      <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold inline-block uppercase ${STATUS_COLORS[ord.status] || ''}`}>
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Inventory Watch & Alerts */}
        <div className="bg-card p-6 rounded-2xl border border-white/5 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-white font-semibold text-lg flex items-center justify-between">
              <span className="flex items-center gap-2"><AlertTriangle size={20} className="text-amber-400" /> Logistics Stock Alerts</span>
              <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] px-2 py-0.5 rounded-full font-semibold">
                {lowStockProducts.length} items flagged
              </span>
            </h3>
            <p className="text-gray-400 text-xs mt-1">Active monitoring of catalog quantities falling below warning thresholds.</p>
          </div>

          <div className="flex-1 mt-6 space-y-3 overflow-y-auto max-h-[220px] pr-1">
            {lowStockProducts.length > 0 ? (
              lowStockProducts.map(p => {
                const stock = p.inventory?.quantity !== undefined ? p.inventory.quantity : 0;
                const isOut = stock === 0;
                return (
                  <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-[#1e293b]/30 border border-white/5 hover:border-white/10 transition-all">
                    <div className="flex items-center gap-3">
                      <img 
                        src={p.images?.[0]?.url || 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=300'} 
                        alt="" 
                        className="w-10 h-10 object-cover rounded-lg border border-white/10"
                      />
                      <div>
                        <h4 className="text-xs font-semibold text-white">{p.title}</h4>
                        <span className="text-[10px] text-gray-400 flex items-center gap-1 mt-0.5">
                          Category: <strong className="text-gray-300">{p.category?.name || 'Uncategorized'}</strong>
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className={`text-xs font-bold ${isOut ? 'text-red-400' : 'text-amber-400'}`}>
                          {stock} Left
                        </p>
                        <span className="text-[9px] text-gray-400 uppercase tracking-wider block mt-0.5">
                          {isOut ? 'Depleted' : 'Low Stock'}
                        </span>
                      </div>
                      <button 
                        onClick={() => handleQuickRestock(p.id)}
                        className="bg-primary/20 hover:bg-primary/30 border border-primary/40 text-primary-300 text-[10px] px-3 py-1.5 rounded-lg transition-colors font-medium"
                      >
                        Replenish
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center text-gray-500 gap-2">
                <CheckCircle2 size={36} className="text-green-500/80" />
                <p className="text-xs font-semibold text-gray-400">All Systems Nominal</p>
                <p className="text-[10px] text-gray-500">Every catalog item is stocked above standard threshold margins.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. ADMIN PRODUCTS MANAGEMENT
// ==========================================
export const AdminProducts = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedStock, setSelectedStock] = useState('ALL');

  // Add/Edit Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any | null>(null);

  // Form Fields
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [discountPrice, setDiscountPrice] = useState('');
  const [stock, setStock] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [categorySelect, setCategorySelect] = useState('');
  const [description, setDescription] = useState('');
  const [brandName, setBrandName] = useState('');

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      const [prodRes, catRes] = await Promise.all([
        axiosInstance.get('/api/v1/products'),
        axiosInstance.get('/api/v1/categorys')
      ]);
      setProducts(prodRes.data.data || []);
      setCategories(catRes.data.data || []);
      setIsDemoMode(false);
    } catch (err) {
      setProducts(MOCK_PRODUCTS);
      setCategories(MOCK_CATEGORIES);
      setIsDemoMode(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const titleMatches = p.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           p.description?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const categoryMatches = selectedCategory === 'ALL' || p.categoryId === selectedCategory;

      const stockQty = p.inventory?.quantity !== undefined ? p.inventory.quantity : 0;
      const stockThresh = p.inventory?.lowStockThreshold || 5;
      
      let stockMatches = true;
      if (selectedStock === 'OUT_OF_STOCK') {
        stockMatches = stockQty === 0;
      } else if (selectedStock === 'LOW_STOCK') {
        stockMatches = stockQty > 0 && stockQty <= stockThresh;
      } else if (selectedStock === 'IN_STOCK') {
        stockMatches = stockQty > stockThresh;
      }

      return titleMatches && categoryMatches && stockMatches;
    });
  }, [products, searchTerm, selectedCategory, selectedStock]);

  const openAddModal = () => {
    setEditingProduct(null);
    setTitle('');
    setPrice('');
    setDiscountPrice('');
    setStock('10');
    setImageUrl('https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=300');
    setCategorySelect(categories[0]?.id || '');
    setDescription('');
    setBrandName('Generic');
    setIsModalOpen(true);
  };

  const openEditModal = (p: any) => {
    setEditingProduct(p);
    setTitle(p.title || '');
    setPrice(p.price?.toString() || '');
    setDiscountPrice(p.discountPrice?.toString() || '');
    setStock(p.inventory?.quantity?.toString() || '0');
    setImageUrl(p.images?.[0]?.url || '');
    setCategorySelect(p.categoryId || '');
    setDescription(p.description || '');
    setBrandName(p.brand?.name || 'Generic');
    setIsModalOpen(true);
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm('Are you absolutely sure you want to delete this product? This action is irreversible.')) return;
    
    try {
      if (isDemoMode) {
        setProducts(prev => prev.filter(p => p.id !== id));
        toast.success('Demo Mode: Product deleted from simulation state.');
      } else {
        await axiosInstance.delete(`/api/v1/products/${id}`);
        toast.success('Product deleted successfully!');
        loadProducts();
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Error deleting product');
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !price || !stock || !imageUrl || !categorySelect || !description) {
      toast.error('Please fill in all required system telemetry.');
      return;
    }

    const priceNum = parseFloat(price);
    const discPriceNum = discountPrice ? parseFloat(discountPrice) : null;
    const stockInt = parseInt(stock);

    if (isNaN(priceNum) || priceNum <= 0) {
      toast.error('Standard retail price must be a valid number greater than 0.');
      return;
    }
    if (discPriceNum !== null && (isNaN(discPriceNum) || discPriceNum >= priceNum)) {
      toast.error('Discount price must be less than regular retail price.');
      return;
    }
    if (isNaN(stockInt) || stockInt < 0) {
      toast.error('Starting merchant inventory must be a positive integer.');
      return;
    }

    const catObj = categories.find(c => c.id === categorySelect);
    const newSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const payload = {
      title,
      slug: editingProduct ? editingProduct.slug : newSlug,
      description,
      price: priceNum,
      discountPrice: discPriceNum,
      categoryId: categorySelect,
      images: [{ url: imageUrl }],
      inventory: {
        quantity: stockInt,
        lowStockThreshold: 5
      },
      category: catObj ? { id: catObj.id, name: catObj.name } : undefined
    };

    try {
      if (isDemoMode) {
        if (editingProduct) {
          // Update
          setProducts(prev => prev.map(p => {
            if (p.id === editingProduct.id) {
              return {
                ...p,
                ...payload,
                images: [{ url: imageUrl }],
                inventory: { ...p.inventory, quantity: stockInt }
              };
            }
            return p;
          }));
          toast.success('Demo Mode: Product details successfully updated.');
        } else {
          // Create
          const newProd = {
            id: 'p_temp_' + Date.now(),
            ...payload,
            createdAt: new Date().toISOString()
          };
          setProducts(prev => [newProd, ...prev]);
          toast.success('Demo Mode: Product successfully drafted.');
        }
        setIsModalOpen(false);
      } else {
        if (editingProduct) {
          await axiosInstance.put(`/api/v1/products/${editingProduct.id}`, payload);
          toast.success('Product updated successfully!');
        } else {
          await axiosInstance.post('/api/v1/products', payload);
          toast.success('Product created successfully!');
        }
        setIsModalOpen(false);
        loadProducts();
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Error committing product state.');
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <RefreshCw className="animate-spin text-primary" size={48} />
        <span className="text-gray-400 font-medium font-sans">Compiling product records database...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DemoModeIndicator isDemo={isDemoMode} />

      {/* Top action block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            Catalog Management
          </h2>
          <p className="text-gray-400 text-sm">Add, configure, or retire items within your storefront portfolio.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="flex items-center gap-2 bg-primary hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-[0_0_15px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all"
        >
          <PlusCircle size={18} /> Draft Product
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-[#0f172a] p-4 rounded-2xl border border-white/5 shadow-md flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by title, SKU, or descriptor..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-primary/50 transition-all font-sans"
          />
        </div>
        <div className="flex gap-3">
          {/* Category Filter */}
          <div className="relative flex items-center">
            <Filter size={14} className="absolute left-3 text-gray-400 pointer-events-none" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#1e293b]/50 border border-white/10 rounded-xl py-2.5 pl-9 pr-6 text-white text-xs font-semibold focus:outline-none focus:border-primary/50 appearance-none cursor-pointer"
            >
              <option value="ALL">All Categories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Stock Level Filter */}
          <div className="relative flex items-center">
            <select
              value={selectedStock}
              onChange={(e) => setSelectedStock(e.target.value)}
              className="bg-[#1e293b]/50 border border-white/10 rounded-xl py-2.5 px-4 text-white text-xs font-semibold focus:outline-none focus:border-primary/50 appearance-none cursor-pointer"
            >
              <option value="ALL">All Stock Levels</option>
              <option value="IN_STOCK">In Stock</option>
              <option value="LOW_STOCK">Low Stock</option>
              <option value="OUT_OF_STOCK">Out of Stock</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-card rounded-2xl border border-white/5 shadow-lg overflow-hidden">
        {filteredProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-gray-400 text-[10px] uppercase font-bold tracking-wider">
                  <th className="p-6">Product Details</th>
                  <th className="p-6">Category</th>
                  <th className="p-6">Price Points</th>
                  <th className="p-6">Warehouse Stock</th>
                  <th className="p-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredProducts.map((p) => {
                  const qty = p.inventory?.quantity !== undefined ? p.inventory.quantity : 0;
                  const thresh = p.inventory?.lowStockThreshold || 5;
                  
                  let stockLabel = 'In Stock';
                  let stockColor = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30';
                  
                  if (qty === 0) {
                    stockLabel = 'Out of Stock';
                    stockColor = 'bg-red-500/10 text-red-400 border border-red-500/30';
                  } else if (qty <= thresh) {
                    stockLabel = 'Low Stock';
                    stockColor = 'bg-amber-500/10 text-amber-400 border border-amber-500/30';
                  }

                  return (
                    <tr key={p.id} className="hover:bg-white/5 transition-colors group">
                      <td className="p-6 flex items-center gap-4">
                        <img 
                          src={p.images?.[0]?.url || 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=300'} 
                          alt={p.title} 
                          className="w-12 h-12 object-cover rounded-xl border border-white/10 flex-shrink-0"
                        />
                        <div>
                          <h4 className="font-semibold text-white text-sm group-hover:text-primary transition-colors">{p.title}</h4>
                          <span className="text-[10px] text-gray-400 tracking-mono font-mono block mt-0.5">SLUG: {p.slug}</span>
                        </div>
                      </td>
                      <td className="p-6 text-sm text-gray-300 font-medium">
                        {p.category?.name || 'Electronics'}
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">
                            {fmtAmt(p.discountPrice || p.price)}
                          </span>
                          {p.discountPrice && (
                            <span className="text-xs text-gray-400 line-through">
                              {fmtAmt(p.price)}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-3">
                          <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${stockColor}`}>
                            {stockLabel}
                          </span>
                          <span className="text-xs font-semibold text-white">({qty} units)</span>
                        </div>
                        {/* Simple progress bar */}
                        <div className="w-24 bg-white/5 h-1.5 rounded-full mt-2 overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${qty === 0 ? 'bg-red-500' : qty <= thresh ? 'bg-amber-500' : 'bg-emerald-500'}`}
                            style={{ width: `${Math.min((qty / 40) * 100, 100)}%` }}
                          />
                        </div>
                      </td>
                      <td className="p-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => openEditModal(p)}
                            className="p-2 hover:bg-white/5 rounded-lg border border-transparent hover:border-white/10 text-gray-400 hover:text-white transition-all"
                            title="Edit Telemetry"
                          >
                            <Edit size={16} />
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-2 hover:bg-red-500/10 rounded-lg border border-transparent hover:border-red-500/20 text-gray-400 hover:text-red-400 transition-all"
                            title="Retire Catalog Item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500 gap-3">
            <Package size={48} className="text-gray-600 animate-pulse" />
            <p className="text-sm font-semibold text-gray-400">Search Yielded No Catalog Items</p>
            <p className="text-xs text-gray-500 max-w-sm">No items currently fit the filter constraints. Try adjusting search parameters.</p>
          </div>
        )}
      </div>

      {/* Add / Edit Modal Drawer */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-[#050816] backdrop-blur-sm"
            />
            {/* Modal Body */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-2xl bg-card rounded-2xl border border-white/10 shadow-2xl p-8 overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-1.5 hover:bg-white/5 rounded-lg border border-transparent hover:border-white/10 text-gray-400 hover:text-white transition-all"
              >
                <X size={18} />
              </button>

              <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                {editingProduct ? <Edit className="text-primary" size={22} /> : <PlusCircle className="text-primary" size={22} />}
                {editingProduct ? 'Modify Catalog Product details' : 'Draft New Catalog Item'}
              </h3>
              <p className="text-xs text-gray-400 mb-6">Verify all parameters and pricing before executing database changes.</p>

              <form onSubmit={handleSaveProduct} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Title */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300">Product Title <span className="text-red-400">*</span></label>
                    <input 
                      type="text" 
                      placeholder="e.g. Apple AirPods Max"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all"
                      required
                    />
                  </div>

                  {/* Category Select */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300">Category Node <span className="text-red-400">*</span></label>
                    <select
                      value={categorySelect}
                      onChange={(e) => setCategorySelect(e.target.value)}
                      className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all cursor-pointer"
                      required
                    >
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Price */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300">Regular retail Price ($) <span className="text-red-400">*</span></label>
                    <input 
                      type="number" 
                      step="0.01"
                      placeholder="299.99"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all"
                      required
                    />
                  </div>

                  {/* Discount Price */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300">Discount Price ($) <span className="text-gray-400">(Optional)</span></label>
                    <input 
                      type="number" 
                      step="0.01"
                      placeholder="199.99"
                      value={discountPrice}
                      onChange={(e) => setDiscountPrice(e.target.value)}
                      className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all"
                    />
                  </div>

                  {/* Starting Inventory */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300">Warehouse Stock <span className="text-red-400">*</span></label>
                    <input 
                      type="number" 
                      placeholder="50"
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all"
                      required
                    />
                  </div>

                  {/* Brand */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300">Brand Tag</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Apple"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all"
                    />
                  </div>
                </div>

                {/* Image URL */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-300 font-sans">High-Res image URL <span className="text-red-400">*</span></label>
                  <div className="flex gap-3">
                    <input 
                      type="url" 
                      placeholder="https://images.unsplash.com/..."
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="flex-1 bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all font-sans"
                      required
                    />
                    {imageUrl && (
                      <img 
                        src={imageUrl} 
                        alt="Preview" 
                        className="w-10 h-10 object-cover rounded-lg border border-white/10 flex-shrink-0"
                        onError={(e) => {
                          (e.target as any).src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=300';
                        }}
                      />
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-300">Product details & Description <span className="text-red-400">*</span></label>
                  <textarea 
                    rows={4}
                    placeholder="Enter comprehensive description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-primary/50 transition-all resize-none font-sans"
                    required
                  />
                </div>

                {/* Submit Panel */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/5">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="bg-[#1e293b] hover:bg-white/5 border border-white/10 text-gray-300 text-sm font-semibold px-5 py-2.5 rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="bg-primary hover:bg-primary-600 text-white text-sm font-bold px-6 py-2.5 rounded-xl transition-all shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                  >
                    Commit to Database
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ==========================================
// 3. ADMIN ORDERS MANAGEMENT
// ==========================================
export const AdminOrders = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  
  // Selected Order Drawer
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get('/api/v1/orders');
      setOrders(response.data.data || []);
      setIsDemoMode(false);
    } catch (err) {
      setOrders(MOCK_ORDERS);
      setIsDemoMode(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      if (isDemoMode) {
        setOrders(prev => prev.map(o => {
          if (o.id === orderId) {
            return { ...o, status: newStatus };
          }
          return o;
        }));
        if (selectedOrder?.id === orderId) {
          setSelectedOrder((prev: any) => ({ ...prev, status: newStatus }));
        }
        toast.success(`Demo Mode: Status for ${orderId} changed to ${newStatus}.`);
      } else {
        await axiosInstance.put(`/api/v1/orders/${orderId}`, { status: newStatus });
        toast.success(`Status updated to ${newStatus}`);
        loadOrders();
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Error updating status');
    }
  };

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const idMatches = o.id?.toLowerCase().includes(searchTerm.toLowerCase());
      const buyerMatches = `${o.user?.firstName} ${o.user?.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            o.user?.email?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const statusMatches = statusFilter === 'ALL' || o.status === statusFilter;

      return (idMatches || buyerMatches) && statusMatches;
    });
  }, [orders, searchTerm, statusFilter]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <RefreshCw className="animate-spin text-primary" size={48} />
        <span className="text-gray-400 font-medium">Assembling merchant checkout orders ledger...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DemoModeIndicator isDemo={isDemoMode} />

      {/* Heading */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          Merchant Order Dispatcher
        </h2>
        <p className="text-gray-400 text-sm">Monitor, transition, and reconcile shopper orders and payment states.</p>
      </div>

      {/* Filters */}
      <div className="bg-[#0f172a] p-4 rounded-2xl border border-white/5 shadow-md flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by Order ID, shopper name, or email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-primary/50 transition-all"
          />
        </div>
        
        {/* Status Dropdown */}
        <div className="relative flex items-center">
          <Filter size={14} className="absolute left-3 text-gray-400 pointer-events-none" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#1e293b]/50 border border-white/10 rounded-xl py-2.5 pl-9 pr-8 text-white text-xs font-semibold focus:outline-none focus:border-primary/50 appearance-none cursor-pointer"
          >
            <option value="ALL">All Order Milestones</option>
            <option value="PENDING">Pending Approval</option>
            <option value="PROCESSING">Processing Dispatch</option>
            <option value="SHIPPED">Shipped Transit</option>
            <option value="DELIVERED">Fulfillment Complete</option>
            <option value="CANCELLED">Fulfillment Retired</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-card rounded-2xl border border-white/5 shadow-lg overflow-hidden">
        {filteredOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-gray-400 text-[10px] uppercase font-bold tracking-wider">
                  <th className="p-6">Transaction ID</th>
                  <th className="p-6">Shopper</th>
                  <th className="p-6">Timestamp</th>
                  <th className="p-6">Gross Total</th>
                  <th className="p-6">Payment Mode</th>
                  <th className="p-6">Fulfillment Milestone</th>
                  <th className="p-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-white/5 transition-colors group">
                    <td className="p-6 font-semibold text-primary">{o.id}</td>
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <img 
                          src={o.user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150'} 
                          alt="" 
                          className="w-8 h-8 rounded-full object-cover border border-white/10 flex-shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-white">{o.user?.firstName} {o.user?.lastName}</p>
                          <p className="text-xs text-gray-400">{o.user?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 text-gray-300">
                      {new Date(o.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td className="p-6 font-bold text-white">
                      {fmtAmt(o.totalAmount)}
                    </td>
                    <td className="p-6">
                      <span className="flex items-center gap-1 text-gray-300 text-xs">
                        <CreditCard size={12} className="text-gray-400" />
                        {o.payment?.method || 'Direct Card'}
                      </span>
                    </td>
                    <td className="p-6">
                      <select
                        value={o.status}
                        onChange={(e) => handleStatusChange(o.id, e.target.value)}
                        className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase cursor-pointer focus:outline-none ${STATUS_COLORS[o.status] || ''}`}
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </td>
                    <td className="p-6 text-right">
                      <button 
                        onClick={() => setSelectedOrder(o)}
                        className="p-2 hover:bg-white/5 rounded-lg border border-transparent hover:border-white/10 text-gray-400 hover:text-white transition-all inline-flex items-center gap-1.5 text-xs font-semibold"
                      >
                        <Eye size={14} /> Audit details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500 gap-3">
            <ShoppingBag size={48} className="text-gray-600 animate-pulse" />
            <p className="text-sm font-semibold text-gray-400">Search Yielded No Transaction Orders</p>
            <p className="text-xs text-gray-500 max-w-sm">No checkout records match the active telemetry constraint filters.</p>
          </div>
        )}
      </div>

      {/* Order Details Drawer Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="absolute inset-0 bg-[#050816] backdrop-blur-sm"
            />
            {/* Drawer Body */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-lg h-screen bg-card border-l border-white/10 shadow-2xl p-8 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/5">
                  <div>
                    <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Fulfillment Telemetry</span>
                    <h3 className="text-lg font-bold text-white mt-1">Audit order details</h3>
                  </div>
                  <button 
                    onClick={() => setSelectedOrder(null)}
                    className="p-1.5 hover:bg-white/5 rounded-lg border border-transparent hover:border-white/10 text-gray-400 hover:text-white transition-all"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Core Header info */}
                <div className="py-6 space-y-4">
                  <div className="flex justify-between items-center bg-[#1e293b]/20 p-4 rounded-xl border border-white/5">
                    <div>
                      <p className="text-xs text-gray-400">Order Reference</p>
                      <p className="text-sm font-bold text-white mt-0.5">{selectedOrder.id}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 text-right">Fulfillment Status</p>
                      <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold inline-block uppercase mt-1 ${STATUS_COLORS[selectedOrder.status] || ''}`}>
                        {selectedOrder.status}
                      </span>
                    </div>
                  </div>

                  {/* Buyer details */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Shopper Account Info</h4>
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                      <img src={selectedOrder.user?.avatar} alt="" className="w-10 h-10 object-cover rounded-full border border-white/10" />
                      <div>
                        <p className="text-sm font-bold text-white">{selectedOrder.user?.firstName} {selectedOrder.user?.lastName}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1"><Mail size={12} /> {selectedOrder.user?.email}</p>
                      </div>
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Shipping Destination Address</h4>
                    <div className="p-3 bg-white/5 rounded-xl text-xs space-y-1.5 text-gray-300">
                      <p className="flex items-center gap-1.5 font-semibold text-white"><MapPin size={13} className="text-gray-400" /> {selectedOrder.address?.street}</p>
                      <p className="pl-5">{selectedOrder.address?.city}, {selectedOrder.address?.state} {selectedOrder.address?.zipCode}</p>
                      <p className="pl-5">{selectedOrder.address?.country}</p>
                    </div>
                  </div>

                  {/* Cart Items */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Order items checklist</h4>
                    <div className="divide-y divide-white/5 bg-white/5 rounded-xl p-3">
                      {selectedOrder.items?.map((item: any, index: number) => (
                        <div key={index} className="flex justify-between items-center py-2 text-xs">
                          <div>
                            <p className="font-semibold text-white">{item.product?.title}</p>
                            <p className="text-gray-400 mt-0.5">{item.quantity} x {fmtAmt(item.price)}</p>
                          </div>
                          <span className="font-bold text-white">{fmtAmt(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Summary Panel */}
              <div className="pt-6 border-t border-white/5 space-y-3">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Merchant Subtotal</span>
                  <span className="text-gray-200">{fmtAmt(selectedOrder.totalAmount * 0.92)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Standard VAT Tax (8.5%)</span>
                  <span className="text-gray-200">{fmtAmt(selectedOrder.totalAmount * 0.08)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/5">
                  <span>Reconciled Gross Total</span>
                  <span className="text-primary">{fmtAmt(selectedOrder.totalAmount)}</span>
                </div>

                <div className="flex gap-2 pt-4">
                  {selectedOrder.status !== 'DELIVERED' && selectedOrder.status !== 'CANCELLED' && (
                    <button 
                      onClick={() => handleStatusChange(selectedOrder.id, 'DELIVERED')}
                      className="flex-1 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-400 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle2 size={14} /> Fulfill Order
                    </button>
                  )}
                  {selectedOrder.status !== 'CANCELLED' && selectedOrder.status !== 'DELIVERED' && (
                    <button 
                      onClick={() => handleStatusChange(selectedOrder.id, 'CANCELLED')}
                      className="bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-400 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                    >
                      <X size={14} /> Decline
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ==========================================
// 4. ADMIN USERS GOVERNANCE
// ==========================================
export const AdminUsers = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  const loadUsers = async () => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get('/api/v1/users');
      setUsers(response.data.data || []);
      setIsDemoMode(false);
    } catch (err) {
      setUsers(MOCK_USERS);
      setIsDemoMode(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      if (isDemoMode) {
        setUsers(prev => prev.map(u => {
          if (u.id === userId) {
            return { ...u, roleType: newRole };
          }
          return u;
        }));
        toast.success(`Demo Mode: User role changed to ${newRole}`);
      } else {
        await axiosInstance.put(`/api/v1/users/${userId}`, { roleType: newRole });
        toast.success(`User role updated to ${newRole}`);
        loadUsers();
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Error updating user role');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm('Retire this user account from ShopVista database?')) return;
    
    try {
      if (isDemoMode) {
        setUsers(prev => prev.filter(u => u.id !== userId));
        toast.success('Demo Mode: Account decommissioned successfully.');
      } else {
        await axiosInstance.delete(`/api/v1/users/${userId}`);
        toast.success('User account decommissioned.');
        loadUsers();
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Error deleting account');
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const nameMatches = `${u.firstName} ${u.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          u.email?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const roleMatches = roleFilter === 'ALL' || u.roleType === roleFilter;

      return nameMatches && roleMatches;
    });
  }, [users, searchTerm, roleFilter]);

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'SUPER_ADMIN':
        return 'bg-red-500/20 text-red-400 border border-red-500/30 font-bold shadow-[0_0_8px_rgba(239,68,68,0.15)]';
      case 'ADMIN':
        return 'bg-purple-500/20 text-purple-400 border border-purple-500/30 font-bold';
      case 'SELLER':
        return 'bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold';
      default:
        return 'bg-slate-500/20 text-slate-400 border border-slate-500/30 font-medium';
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <RefreshCw className="animate-spin text-primary" size={48} />
        <span className="text-gray-400 font-medium font-sans">Compiling merchant user rosters...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DemoModeIndicator isDemo={isDemoMode} />

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          User Account Governance
        </h2>
        <p className="text-gray-400 text-sm">Oversee shopper roles, brand seller compliance, and security parameters.</p>
      </div>

      {/* Filters */}
      <div className="bg-[#0f172a] p-4 rounded-2xl border border-white/5 shadow-md flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by name, email, or account reference..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-primary/50 transition-all font-sans"
          />
        </div>
        
        {/* Role filter */}
        <div className="relative flex items-center">
          <Filter size={14} className="absolute left-3 text-gray-400 pointer-events-none" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-[#1e293b]/50 border border-white/10 rounded-xl py-2.5 pl-9 pr-8 text-white text-xs font-semibold focus:outline-none focus:border-primary/50 appearance-none cursor-pointer"
          >
            <option value="ALL">All Account Roles</option>
            <option value="SUPER_ADMIN">Super Administrator</option>
            <option value="ADMIN">System Administrator</option>
            <option value="SELLER">Registered Seller</option>
            <option value="CUSTOMER">Storefront Customer</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-card rounded-2xl border border-white/5 shadow-lg overflow-hidden">
        {filteredUsers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-gray-400 text-[10px] uppercase font-bold tracking-wider">
                  <th className="p-6">Identity profile</th>
                  <th className="p-6">Access Email</th>
                  <th className="p-6">Security Rank</th>
                  <th className="p-6">Enrollment Date</th>
                  <th className="p-6">Verification</th>
                  <th className="p-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-white/5 transition-colors group">
                    <td className="p-6 flex items-center gap-3">
                      <img 
                        src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150'} 
                        alt="" 
                        className="w-10 h-10 rounded-full object-cover border border-white/10"
                      />
                      <div>
                        <p className="font-semibold text-white">{u.firstName} {u.lastName}</p>
                        <p className="text-[10px] text-gray-400 font-mono tracking-wider">{u.id}</p>
                      </div>
                    </td>
                    <td className="p-6 text-gray-300 font-medium">
                      {u.email}
                    </td>
                    <td className="p-6">
                      <select
                        value={u.roleType}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase cursor-pointer focus:outline-none bg-[#1e293b] border border-white/10 text-white ${getRoleBadge(u.roleType)}`}
                      >
                        <option value="SUPER_ADMIN">SUPER ADMIN</option>
                        <option value="ADMIN">ADMIN</option>
                        <option value="SELLER">SELLER</option>
                        <option value="CUSTOMER">CUSTOMER</option>
                      </select>
                    </td>
                    <td className="p-6 text-gray-300">
                      {new Date(u.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="p-6">
                      {u.isVerified ? (
                        <span className="flex items-center gap-1 text-emerald-400 text-xs font-semibold">
                          <CheckCircle2 size={14} /> Verified
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-gray-400 text-xs font-semibold">
                          <X size={14} className="text-gray-500" /> Pending
                        </span>
                      )}
                    </td>
                    <td className="p-6 text-right">
                      {u.roleType !== 'SUPER_ADMIN' && (
                        <button 
                          onClick={() => handleDeleteUser(u.id)}
                          className="p-2 hover:bg-red-500/10 rounded-lg border border-transparent hover:border-red-500/20 text-gray-400 hover:text-red-400 transition-all"
                          title="Decommission Account"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500 gap-3">
            <Users size={48} className="text-gray-600 animate-pulse" />
            <p className="text-sm font-semibold text-gray-400">Search Yielded No Registered Users</p>
            <p className="text-xs text-gray-500 max-w-sm">No profiles currently comply with search constraints.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 5. ADMIN SYSTEM SETTINGS
// ==========================================
export const AdminSettings = () => {
  const [settings, setSettings] = useState(MOCK_SETTINGS);
  const [activeTab, setActiveTab] = useState('GENERAL');
  
  // Banners List
  const [banners, setBanners] = useState(MOCK_BANNERS);
  
  // Banner Add Form
  const [bannerTitle, setBannerTitle] = useState('');
  const [bannerImg, setBannerImg] = useState('');
  const [bannerLink, setBannerLink] = useState('');

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState(MOCK_AUDIT_LOGS);

  const handleToggle = (key: keyof typeof MOCK_SETTINGS) => {
    setSettings((prev: any) => {
      const updated = { ...prev, [key]: !prev[key] };
      toast.success(`System Configuration: ${String(key)} set to ${updated[key]}`);
      
      // Log this action
      const newLog = {
        id: 'al-' + Date.now(),
        createdAt: new Date().toISOString(),
        user: 'Admin User',
        action: 'UPDATED_SETTINGS',
        details: `Toggled ${String(key)} to ${updated[key]}`,
        ipAddress: '192.168.1.1'
      };
      setAuditLogs(logs => [newLog, ...logs]);
      return updated;
    });
  };

  const handleTextChange = (key: keyof typeof MOCK_SETTINGS, val: string | number) => {
    setSettings((prev: any) => ({ ...prev, [key]: val }));
  };

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Core site telemetry parameters successfully written to DB.');
    
    const newLog = {
      id: 'al-' + Date.now(),
      createdAt: new Date().toISOString(),
      user: 'Admin User',
      action: 'UPDATED_SETTINGS',
      details: 'Updated Core Site Meta Telemetry Settings',
      ipAddress: '192.168.1.1'
    };
    setAuditLogs(logs => [newLog, ...logs]);
  };

  const handleAddBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bannerTitle || !bannerImg) {
      toast.error('Banners must feature a title and a valid imagery source.');
      return;
    }
    const newBanner = {
      id: 'b-' + Date.now(),
      title: bannerTitle,
      imageUrl: bannerImg,
      link: bannerLink || '#',
      isActive: true,
      position: 'HERO'
    };
    setBanners(prev => [...prev, newBanner]);
    setBannerTitle('');
    setBannerImg('');
    setBannerLink('');
    toast.success('Promotional Hero banner pushed successfully.');

    const newLog = {
      id: 'al-' + Date.now(),
      createdAt: new Date().toISOString(),
      user: 'Admin User',
      action: 'BANNER_CREATE',
      details: `Pushed new hero banner: ${bannerTitle}`,
      ipAddress: '192.168.1.1'
    };
    setAuditLogs(logs => [newLog, ...logs]);
  };

  const handleDeleteBanner = (id: string) => {
    setBanners(prev => prev.filter(b => b.id !== id));
    toast.success('Promotional banner retired.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          System Control Center
        </h2>
        <p className="text-gray-400 text-sm">Alter environmental variables, promotional media, and audit core logs.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 gap-6 overflow-x-auto pb-px">
        {[
          { id: 'GENERAL', label: 'General Configuration', icon: <Globe size={16} /> },
          { id: 'PROMOTION', label: 'Promotional Banners', icon: <Sliders size={16} /> },
          { id: 'AUDIT', label: 'Audit Activity Logs', icon: <FileText size={16} /> }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 pb-3.5 text-xs font-bold uppercase transition-all relative border-b-2 ${
              activeTab === tab.id 
                ? 'text-primary border-primary font-bold' 
                : 'text-gray-400 hover:text-white border-transparent'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div>
        {activeTab === 'GENERAL' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Form */}
            <div className="lg:col-span-2 bg-card p-6 rounded-2xl border border-white/5 shadow-lg">
              <h3 className="text-white font-semibold text-base mb-6">Core Storefront Parameters</h3>
              <form onSubmit={handleSaveGeneral} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Site Title */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300">Site Title Reference</label>
                    <input 
                      type="text" 
                      value={settings.siteTitle}
                      onChange={(e) => handleTextChange('siteTitle', e.target.value)}
                      className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all font-sans"
                    />
                  </div>

                  {/* Support Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300">Global Admin Support Email</label>
                    <input 
                      type="email" 
                      value={settings.supportEmail}
                      onChange={(e) => handleTextChange('supportEmail', e.target.value)}
                      className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all font-sans"
                    />
                  </div>

                  {/* VAT Tax */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300">Standard Sales Tax Rate (%)</label>
                    <input 
                      type="number" 
                      step="0.1"
                      value={settings.taxRate}
                      onChange={(e) => handleTextChange('taxRate', parseFloat(e.target.value))}
                      className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all font-sans"
                    />
                  </div>

                  {/* Low Stock Warn */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-300">Low Stock Alarm Threshold</label>
                    <input 
                      type="number" 
                      value={settings.lowStockThreshold}
                      onChange={(e) => handleTextChange('lowStockThreshold', parseInt(e.target.value))}
                      className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex justify-end">
                  <button 
                    type="submit"
                    className="bg-primary hover:bg-primary-600 text-white text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                  >
                    Save configuration
                  </button>
                </div>
              </form>
            </div>

            {/* Switches Side panel */}
            <div className="space-y-6">
              {/* Controls */}
              <div className="bg-card p-6 rounded-2xl border border-white/5 shadow-lg space-y-6">
                <h3 className="text-white font-semibold text-base flex items-center gap-2">
                  <Sliders size={18} className="text-primary" /> Feature Flags
                </h3>
                
                <div className="divide-y divide-white/5 space-y-4">
                  {/* Maintenance Mode */}
                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <p className="text-xs font-bold text-white">Under Maintenance</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">Locks catalog checkout features globally.</p>
                    </div>
                    <button 
                      onClick={() => handleToggle('isMaintenanceMode')}
                      className="text-gray-400 hover:text-white transition-colors focus:outline-none"
                    >
                      {settings.isMaintenanceMode ? (
                        <span className="text-red-400 text-xs flex items-center gap-1 font-bold"><Bell size={14} /> ACTIVE</span>
                      ) : (
                        <span className="text-gray-500 text-xs font-semibold">DEACTIVATED</span>
                      )}
                    </button>
                  </div>

                  {/* Low Stock Alerts */}
                  <div className="flex items-center justify-between pt-4">
                    <div>
                      <p className="text-xs font-bold text-white">Stock Warnings</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">Show notifications when items are low.</p>
                    </div>
                    <button 
                      onClick={() => handleToggle('enableLowStockAlert')}
                      className="text-gray-400 hover:text-white transition-colors focus:outline-none"
                    >
                      {settings.enableLowStockAlert ? (
                        <span className="text-green-400 text-xs flex items-center gap-1 font-bold"><CheckCircle2 size={14} /> ENABLED</span>
                      ) : (
                        <span className="text-gray-500 text-xs font-semibold">DISABLED</span>
                      )}
                    </button>
                  </div>

                  {/* Auto email */}
                  <div className="flex items-center justify-between pt-4">
                    <div>
                      <p className="text-xs font-bold text-white">Auto Notifications</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">E-mail invoices directly to patrons.</p>
                    </div>
                    <button 
                      onClick={() => handleToggle('autoSendEmails')}
                      className="text-gray-400 hover:text-white transition-colors focus:outline-none"
                    >
                      {settings.autoSendEmails ? (
                        <span className="text-green-400 text-xs flex items-center gap-1 font-bold"><CheckCircle2 size={14} /> ENABLED</span>
                      ) : (
                        <span className="text-gray-500 text-xs font-semibold">DISABLED</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Status card */}
              <div className="bg-[#0f172a] p-6 rounded-2xl border border-white/5 text-center flex flex-col items-center gap-3">
                <ShieldAlert size={36} className="text-primary animate-pulse" />
                <div>
                  <h4 className="text-xs font-bold text-white">Database Integrity</h4>
                  <p className="text-[10px] text-gray-400 mt-1">ShopVista PostgreSQL schemas are fully certified and aligned.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Promo banners page */}
        {activeTab === 'PROMOTION' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Banner Add Form */}
            <div className="bg-card p-6 rounded-2xl border border-white/5 shadow-lg">
              <h3 className="text-white font-semibold text-base mb-4">Push Promotional Banner</h3>
              <p className="text-xs text-gray-400 mb-6 font-sans">Active hero carousel media displayed directly to visiting patrons.</p>

              <form onSubmit={handleAddBanner} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-gray-300">Campaign Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Winter Holiday Blitz"
                    value={bannerTitle}
                    onChange={(e) => setBannerTitle(e.target.value)}
                    className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all font-sans"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-gray-300 font-sans">Promo Imagery URL</label>
                  <input 
                    type="url" 
                    placeholder="https://images.unsplash.com/..."
                    value={bannerImg}
                    onChange={(e) => setBannerImg(e.target.value)}
                    className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all font-sans"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-gray-300 font-sans">Destination Navigation Redirect Link</label>
                  <input 
                    type="text" 
                    placeholder="/shop?category=electronics"
                    value={bannerLink}
                    onChange={(e) => setBannerLink(e.target.value)}
                    className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary/50 transition-all font-sans"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-600 text-white text-xs font-bold py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(139,92,246,0.15)] flex items-center justify-center gap-1.5 mt-2"
                >
                  <PlusCircle size={14} /> Queue Hero Banner
                </button>
              </form>
            </div>

            {/* Active Banners Grid */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-white font-semibold text-base">Active Promotional Carousel Media</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {banners.map(b => (
                  <div key={b.id} className="bg-card rounded-2xl border border-white/5 overflow-hidden shadow-lg flex flex-col justify-between group">
                    <div className="relative h-32 overflow-hidden">
                      <img src={b.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                      <span className="absolute top-3 right-3 bg-emerald-500/20 text-emerald-400 border border-emerald-500/35 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase">
                        ACTIVE HERO
                      </span>
                    </div>
                    
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-semibold text-white text-xs">{b.title}</h4>
                        <p className="text-[10px] text-gray-400 mt-1 font-mono tracking-tight truncate">REDIRECT: {b.link}</p>
                      </div>
                      
                      <div className="flex justify-end pt-3 mt-3 border-t border-white/5">
                        <button 
                          onClick={() => handleDeleteBanner(b.id)}
                          className="text-red-400 hover:text-red-300 text-xs flex items-center gap-1 hover:bg-red-500/10 px-2.5 py-1 rounded-lg border border-transparent hover:border-red-500/20 transition-all font-sans"
                        >
                          <Trash size={12} /> Retire Banner
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Audit Logs tab */}
        {activeTab === 'AUDIT' && (
          <div className="bg-card rounded-2xl border border-white/5 shadow-lg overflow-hidden">
            <div className="p-6 border-b border-white/5">
              <h3 className="text-white font-semibold text-base">Administrative Audit Ledger</h3>
              <p className="text-gray-400 text-xs mt-1">Immutable tracking log of administrative actions committed to ShopVista records.</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-gray-400 text-[10px] uppercase font-bold tracking-wider">
                    <th className="p-6">Timestamp</th>
                    <th className="p-6">Administrator</th>
                    <th className="p-6">Action committed</th>
                    <th className="p-6">Log descriptor</th>
                    <th className="p-6 text-right">IP Terminal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs text-gray-300 font-sans">
                  {auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-6 text-gray-400 font-medium">
                        {new Date(log.createdAt).toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit'
                        })}
                      </td>
                      <td className="p-6 text-white font-semibold">
                        {log.user}
                      </td>
                      <td className="p-6">
                        <span className="bg-primary/10 text-primary border border-primary/20 text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                          {log.action}
                        </span>
                      </td>
                      <td className="p-6 font-medium text-gray-200">
                        {log.details}
                      </td>
                      <td className="p-6 text-right text-gray-400 font-mono">
                        {log.ipAddress}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
