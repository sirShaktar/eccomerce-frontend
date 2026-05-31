import axiosInstance from '../../lib/axiosInstance';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const getProducts = createAsyncThunk(
  'products/getProducts',
  async (_, thunkAPI) => {
    try {
      const response = await axiosInstance.get('/api/v1/products');
      return response.data.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getProductById = createAsyncThunk(
  'products/getProductById',
  async (id: string, thunkAPI) => {
    try {
      const response = await axiosInstance.get(`/api/v1/products/${id}`);
      return response.data.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);
