import { createSlice } from '@reduxjs/toolkit';
import { getProducts, getProductById } from './productAPI';

const initialState = {
  products: [] as any[],
  currentProduct: null as any,
  isLoading: false,
  isProductLoading: false,
  error: null as string | null,
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload;
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(getProductById.pending, (state) => {
        state.isProductLoading = true;
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.isProductLoading = false;
        state.currentProduct = action.payload;
      })
      .addCase(getProductById.rejected, (state) => {
        state.isProductLoading = false;
        state.currentProduct = null;
      });
  },
});

export default productSlice.reducer;
