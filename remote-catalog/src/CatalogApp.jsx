import React from 'react';
import ProductCard from './components/ProductCard';

const products = [
  { id: 1, name: 'Ноутбук', price: 89990, emoji: '💻' },
  { id: 2, name: 'Смартфон', price: 59990, emoji: '📱' },
  { id: 3, name: 'Наушники', price: 14990, emoji: '🎧' },
  { id: 4, name: 'Планшет', price: 44990, emoji: '📱' },
  { id: 5, name: 'Клавиатура', price: 7990, emoji: '⌨️' },
  { id: 6, name: 'Монитор', price: 29990, emoji: '🖥️' },
];

const CatalogApp = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2>📚 Каталог товаров</h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        marginTop: '20px'
      }}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default CatalogApp;