import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { Order, OrderStatus } from './orderTypes';

const STORAGE_KEY = 'shopvista_orders';

const DEMO_ORDERS: Order[] = [
  {
    id: 'ORD-7821',
    items: [
      { id: '4', name: 'Sony WH-1000XM5', price: 279, qty: 1, img: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=300&auto=format&fit=crop' },
    ],
    total: 279,
    status: 'DELIVERED',
    createdAt: '2026-05-20T14:30:00.000Z',
    trackingNumber: 'SV7821US',
    shipping: {
      firstName: 'Demo', lastName: 'User', email: 'demo@shopvista.com', phone: '+1 555-0100',
      address: '742 Evergreen Terrace', city: 'Springfield', state: 'IL', zip: '62704', country: 'USA',
    },
  },
  {
    id: 'ORD-9104',
    items: [
      { id: '2', name: 'iPhone 15 Pro Max', price: 999, qty: 1, img: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=300&auto=format&fit=crop' },
      { id: '1', name: 'Apple AirPods Pro', price: 199, qty: 1, img: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=300&auto=format&fit=crop' },
    ],
    total: 1198,
    status: 'SHIPPED',
    createdAt: '2026-05-28T09:15:00.000Z',
    trackingNumber: 'SV9104US',
    shipping: {
      firstName: 'Demo', lastName: 'User', email: 'demo@shopvista.com', phone: '+1 555-0100',
      address: '742 Evergreen Terrace', city: 'Springfield', state: 'IL', zip: '62704', country: 'USA',
    },
  },
];

const loadOrders = (): Order[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_ORDERS));
    return DEMO_ORDERS;
  } catch {
    return DEMO_ORDERS;
  }
};

const saveOrders = (orders: Order[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
};

interface OrderState {
  orders: Order[];
}

const initialState: OrderState = {
  orders: loadOrders(),
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    placeOrder: (state, action: PayloadAction<Omit<Order, 'id' | 'createdAt' | 'status'>>) => {
      const newOrder: Order = {
        ...action.payload,
        id: `ORD-${Date.now().toString().slice(-6)}`,
        status: 'PROCESSING',
        createdAt: new Date().toISOString(),
        trackingNumber: `SV${Date.now().toString().slice(-6)}`,
      };
      state.orders.unshift(newOrder);
      saveOrders(state.orders);
    },
    cancelOrder: (state, action: PayloadAction<string>) => {
      const order = state.orders.find((o) => o.id === action.payload);
      if (order && order.status !== 'DELIVERED' && order.status !== 'CANCELLED') {
        order.status = 'CANCELLED';
        saveOrders(state.orders);
      }
    },
    updateOrderStatus: (state, action: PayloadAction<{ id: string; status: OrderStatus }>) => {
      const order = state.orders.find((o) => o.id === action.payload.id);
      if (order) {
        order.status = action.payload.status;
        saveOrders(state.orders);
      }
    },
  },
});

export const { placeOrder, cancelOrder, updateOrderStatus } = orderSlice.actions;
export default orderSlice.reducer;
