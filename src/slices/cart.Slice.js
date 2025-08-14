
import { createSlice } from '@reduxjs/toolkit';
import { localStorageUtils } from '../utils/localStorage';

const initialState = {
  items: localStorageUtils.getCart(), 
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const existing = state.items.find(item => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      localStorageUtils.saveCart(state.items);
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find(i => i.id === id);
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(i => i.id !== id);
        } else {
          item.quantity = quantity;
        }
      }
      localStorageUtils.saveCart(state.items);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload);
      localStorageUtils.saveCart(state.items);
    },
    clearCart(state) {
      state.items = [];
      localStorageUtils.clearCart();
    }
  }
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

// Selectorlar
export const selectCartItems = state => state.cart.items;
export const selectTotalItems = state =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectTotalPrice = state =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
export const selectItemQuantity = (state, id) => {
  const item = state.cart.items.find(item => item.id === id);
  return item ? item.quantity : 0;
};
