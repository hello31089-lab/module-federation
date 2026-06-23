import React from 'react';

const CartItem = ({ item }) => {
  const handleRemove = () => {
    window.dispatchEvent(new CustomEvent('cartUpdate', {
      detail: { productId: item.productId, action: 'remove' }
    }));
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px',
      marginBottom: '10px',
      background: '#f9f9f9',
      borderRadius: '8px'
    }}>
      <div>
        <h4>{item.productName}</h4>
        <p>Количество: {item.quantity}</p>
        <p>Цена: {item.price} руб. × {item.quantity} = {item.price * item.quantity} руб.</p>
      </div>
      <button
        onClick={handleRemove}
        style={{
          padding: '8px 16px',
          background: '#ef4444',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Удалить
      </button>
    </div>
  );
};

export default CartItem;