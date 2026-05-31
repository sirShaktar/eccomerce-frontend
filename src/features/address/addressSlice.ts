import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

export interface Address {
  id: string;
  label: string;
  firstName: string;
  lastName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

const STORAGE_KEY = 'shopvista_addresses';

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Home',
    firstName: 'Demo',
    lastName: 'User',
    phone: '+1 555-0100',
    street: '742 Evergreen Terrace',
    city: 'Springfield',
    state: 'IL',
    zip: '62704',
    country: 'USA',
    isDefault: true,
  },
];

const loadAddresses = (): Address[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ADDRESSES));
    return DEFAULT_ADDRESSES;
  } catch {
    return DEFAULT_ADDRESSES;
  }
};

const saveAddresses = (addresses: Address[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(addresses));
};

interface AddressState {
  addresses: Address[];
}

const initialState: AddressState = {
  addresses: loadAddresses(),
};

const addressSlice = createSlice({
  name: 'address',
  initialState,
  reducers: {
    addAddress: (state, action: PayloadAction<Omit<Address, 'id'>>) => {
      const newAddress: Address = { ...action.payload, id: `addr-${Date.now()}` };
      if (newAddress.isDefault) {
        state.addresses.forEach((a) => { a.isDefault = false; });
      }
      state.addresses.push(newAddress);
      saveAddresses(state.addresses);
    },
    updateAddress: (state, action: PayloadAction<Address>) => {
      const idx = state.addresses.findIndex((a) => a.id === action.payload.id);
      if (idx >= 0) {
        if (action.payload.isDefault) {
          state.addresses.forEach((a) => { a.isDefault = false; });
        }
        state.addresses[idx] = action.payload;
        saveAddresses(state.addresses);
      }
    },
    deleteAddress: (state, action: PayloadAction<string>) => {
      state.addresses = state.addresses.filter((a) => a.id !== action.payload);
      if (state.addresses.length && !state.addresses.some((a) => a.isDefault)) {
        state.addresses[0].isDefault = true;
      }
      saveAddresses(state.addresses);
    },
    setDefaultAddress: (state, action: PayloadAction<string>) => {
      state.addresses.forEach((a) => { a.isDefault = a.id === action.payload; });
      saveAddresses(state.addresses);
    },
  },
});

export const { addAddress, updateAddress, deleteAddress, setDefaultAddress } = addressSlice.actions;
export default addressSlice.reducer;
