import React from 'react';

const ProductCard = ({ product }) => {
  const handleAddToCart = () => {

    const detail = {
        productId: product.id,
        productName: product.name,
        price: product.price,
        time: Date.now(),
        action: 'add'
      }
    window.dispatchEvent(new CustomEvent('cartUpdate', {
      detail
    }));
    const getted = localStorage.getItem("cards")
    localStorage.setItem("cards", getted ? JSON.stringify([...JSON.parse(getted), detail]) : JSON.stringify([detail]));
    // Визуальная обратная связь
    // alert(`Товар "${product.name}" добавлен в корзину!`);
  };

  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      padding: '20px',
      textAlign: 'center',
      background: '#fff'
    }}>
      <div style={{ fontSize: '48px', marginBottom: '10px' }}>
        {product.emoji}
      </div>
      <h3>{product.name}</h3>
      <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '10px 0' }}>
        {product.price} руб.
      </p>
      <button
        onClick={handleAddToCart}
        style={{
          padding: '10px 20px',
          background: '#10b981',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        Добавить в корзину
      </button>
    </div>
  );
};

export default ProductCard;