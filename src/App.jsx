import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectCartItems,
  selectTotalItems,
  selectTotalPrice,
  selectItemQuantity,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart
} from './slices/cart.Slice';
import {
  fetchProducts,
  selectProducts,
  selectProductsLoading,
  selectProductsError
} from './slices/productSlice';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import OrderConfirmationModal from './components/OrderConfirmationModal';
import './App.css';

function App() {
  const dispatch = useDispatch();

  const products = useSelector(selectProducts);
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);

  const cartItems = useSelector(selectCartItems);
  const totalItems = useSelector(selectTotalItems);
  const totalPrice = useSelector(selectTotalPrice);

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleConfirmOrder = () => setShowModal(true);
  const handleStartNewOrder = () => {
    dispatch(clearCart());
    setShowModal(false);
  };
  const handleCloseModal = () => setShowModal(false);

  if (loading) {
    return <div className="loading"><p>Loading...</p></div>;
  }
  if (error) {
    return (
      <div className="error">
        <p>{error}</p>
        <button onClick={() => dispatch(fetchProducts())}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <main className="main-content">
          <ProductList
            products={products}
            onAddToCart={(p) => dispatch(addToCart(p))}
            getItemQuantity={(id) => useSelector(state => selectItemQuantity(state, id))}
            onUpdateQuantity={(id, qty) => dispatch(updateQuantity({ id, quantity: qty }))}
          />
        </main>
        <aside className="sidebar">
          <Cart
            cartItems={cartItems}
            totalItems={totalItems}
            totalPrice={totalPrice}
            onUpdateQuantity={(id, qty) => dispatch(updateQuantity({ id, quantity: qty }))}
            onRemoveItem={(id) => dispatch(removeFromCart(id))}
            onConfirmOrder={handleConfirmOrder}
          />
        </aside>
      </div>
      <OrderConfirmationModal
        isOpen={showModal}
        cartItems={cartItems}
        totalPrice={totalPrice}
        onStartNewOrder={handleStartNewOrder}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
