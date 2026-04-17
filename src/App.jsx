import React from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { FiHome, FiMenu, FiShoppingCart, FiFileText, FiUser } from 'react-icons/fi';
import { useCart } from './context/CartContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Checkout from './pages/Checkout';

function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { itemsCount } = useCart();

  const navItems = [
    { path: '/', icon: <FiHome />, label: 'Башкы' },
    { path: '/menu', icon: <FiMenu />, label: 'Меню' },
    { path: '/cart', icon: <FiShoppingCart />, label: 'Себет', badge: itemsCount },
    { path: '/orders', icon: <FiFileText />, label: 'Заказдар' },
    { path: '/login', icon: <FiUser />, label: 'Профиль' },
  ];

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      width: '100%',
      backgroundColor: 'var(--nav-bg)',
      display: 'flex',
      justifyContent: 'space-around',
      padding: '12px 10px',
      borderTop: '1px solid var(--border-color)',
      zIndex: 100
    }}>
      {navItems.map((item) => (
        <div 
          key={item.path} 
          onClick={() => navigate(item.path)}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            color: location.pathname === item.path ? 'var(--primary-color)' : 'var(--text-secondary)',
            cursor: 'pointer',
            position: 'relative',
            fontSize: '24px'
          }}
        >
          {item.icon}
          <span style={{ fontSize: '0.7rem' }}>{item.label}</span>
          {item.badge > 0 && (
            <div style={{
              position: 'absolute',
              top: '-5px',
              right: '-5px',
              backgroundColor: 'var(--primary-color)',
              color: 'white',
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.6rem',
              fontWeight: 700
            }}>
              {item.badge}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <BottomNav />
    </>
  );
}

export default App;
