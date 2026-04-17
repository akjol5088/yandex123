import React, { useState } from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '40px' }}>
        <button 
          onClick={() => navigate('/')} 
          style={{ position: 'absolute', top: '20px', left: '20px', fontSize: '1.5rem', color: 'white' }}
        >
          <FiArrowLeft />
        </button>
        <div style={{
          width: '100px', height: '100px', backgroundColor: 'var(--primary-color)', 
          borderRadius: '50%', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem'
        }}>
          👤
        </div>
        <h2>Профиль</h2>
        <p style={{ marginBottom: '32px' }}>Сиздин аккаунтуңуз</p>
        <button className="btn-primary" onClick={() => setIsLoggedIn(false)} style={{ backgroundColor: 'var(--card-bg)', color: 'var(--primary-color)' }}>
          Чыгуу
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ position: 'relative', paddingTop: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
        <button onClick={() => navigate(-1)} className="btn-icon">
          <FiArrowLeft />
        </button>
        <h2 style={{ margin: 0 }}>Кирүү</h2>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🏔️</div>
        <h1 style={{ fontSize: '2rem', lineHeight: '1.1', marginBottom: '16px' }}>Дастархан<br/>кошпоктойбуз!</h1>
        <p>Кыргыздын эң даамдуу тамактары</p>
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
          Email
        </label>
        <input type="email" placeholder="email@gmail.com" />
        
        <label style={{ display: 'block', marginBottom: '8px', marginTop: '16px', fontWeight: 'bold', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
          Сырсөз
        </label>
        <input type="password" placeholder="••••••" />

        <button className="btn-primary" style={{ marginTop: '24px' }} onClick={() => setIsLoggedIn(true)}>
          Кирүү →
        </button>

        <div style={{ 
          marginTop: '24px', 
          backgroundColor: 'var(--card-bg)', 
          padding: '16px', 
          borderRadius: '12px',
          textAlign: 'center',
          color: 'var(--text-secondary)',
          fontSize: '0.8rem'
        }}>
          Демо-администратор:<br/>
          admin@dastarkan.kg / admin123
        </div>
      </div>
    </div>
  );
}
