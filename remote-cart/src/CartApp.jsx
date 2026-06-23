import React, { useState, useEffect } from 'react';
import CartItem from './components/CartItem';

const CartApp = () => {
  const [cartItems, setCartItems] = useState(()=>localStorage.getItem('cards') ? JSON.parse(localStorage.getItem('cards')) : []);

  useEffect(() => {
    // Слушаем события добавления/удаления товаров
    const handleCartUpdate = (event) => {
      const { productId, productName, price, action } = event.detail;
      console.log("event")
      setCartItems(prevItems => {
        if (action === 'add') {
          const existingItem = prevItems.find(item => item.productId === productId);
          if (existingItem) {
            return prevItems.map(item =>
              item.productId === productId
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
          } else {
            return [...prevItems, { productId, productName, price, quantity: 1 }];
          }
        } else if (action === 'remove') {
          const newState =  prevItems.filter(item => item.productId !== productId);
          localStorage.setItem("cards", JSON.stringify(newState))
          return newState;
        }
        return prevItems;
      });
    };

    window.addEventListener('cartUpdate', handleCartUpdate);
    return () => window.removeEventListener('cartUpdate', handleCartUpdate);
  }, []);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>🛒 Корзина</h2>
      
      {cartItems.length === 0 ? (
        <p style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          Корзина пуста
        </p>
      ) : (
        <>
          {cartItems.map(item => (
            <CartItem key={item.productId} item={item} />
          ))}
          
          <div style={{
            marginTop: '20px',
            padding: '20px',
            background: '#f0f0f0',
            borderRadius: '8px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h3>Итого: {total} руб.</h3>
            <button style={{
              padding: '10px 20px',
              background: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Оформить заказ
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartApp;