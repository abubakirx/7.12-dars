// src/slices/productsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE_URL = 'https://json-api.uz/api/project/dessertss';

// Mahsulotlarni API'dan olish
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await fetch(`${API_BASE_URL}/desserts`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.data.map(item => ({
      ...item,
      image: {
        thumbnail: `/assets/${item.image.thumbnail.split('/').pop()}`,
        mobile: `/assets/${item.image.mobile.split('/').pop()}`,
        tablet: `/assets/${item.image.tablet.split('/').pop()}`,
        desktop: `/assets/${item.image.desktop.split('/').pop()}`
      }
    }));
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load products';
      });
  }
});

export default productsSlice.reducer;

// Selectorlar
export const selectProducts = state => state.products.items;
export const selectProductsLoading = state => state.products.loading;
export const selectProductsError = state => state.products.error;
