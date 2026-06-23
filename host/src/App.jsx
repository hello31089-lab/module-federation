import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Динамическая загрузка микрофронтендов
const RemoteCart = React.lazy(() => import('cart/CartApp'));
const RemoteCatalog = React.lazy(() => import('catalog/CatalogApp'));

const Home = () => (
  <div style={{ padding: '20px', textAlign: 'center' }}>
    <h2>Добро пожаловать в Microfrontend Demo</h2>
    <p>Перейдите в Каталог или Корзину</p>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        
        <nav style={{ padding: '10px', background: '#f0f0f0', textAlign: 'center' }}>
          <Link to="/" style={{ margin: '0 10px' }}>Главная</Link>
          <Link to="/catalog" style={{ margin: '0 10px' }}>Каталог</Link>
          <Link to="/cart" style={{ margin: '0 10px' }}>Корзина</Link>
        </nav>

        <main style={{ flex: 1 }}>
          <Suspense fallback={
            <div style={{ padding: '20px', textAlign: 'center' }}>
              Загрузка модуля...
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalog/*" element={<RemoteCatalog />} />
              <Route path="/cart" element={<RemoteCart />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;