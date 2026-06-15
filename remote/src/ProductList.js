import React from "react";

const ProductList = () => {
  const products = [
    { id: 1, name: "Ноутбук", price: 1500 },
    { id: 2, name: "Мышь", price: 25 },
    { id: 3, name: "Клавиатура", price: 75 },
  ];

  const addToCart = (product) => {
    window.dispatchEvent(new CustomEvent("product:added", { detail: product }));
  };

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem 0" }}
    >
      <h2>Список товаров (из Remote приложения)</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} — ${p.price}
            <button onClick={() => addToCart(p)} style={{ marginLeft: "1rem" }}>
              Добавить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
