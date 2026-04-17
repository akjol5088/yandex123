import React, { useState } from 'react';
import { FiBell, FiSearch, FiChevronDown, FiPlus, FiMinus } from 'react-icons/fi';
import { products } from '../data';
import { useCart } from '../context/CartContext';

function Header() {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
      <div 
        onClick={() => alert("Бул жерден сиз шаарды жана зонаны тандай аласыз. Азырынча 'Ош, Борбор' тандалган.")} 
        style={{ cursor: 'pointer' }}
      >
        <p style={{ margin: 0, fontSize: '0.8rem' }}>Жеткирүү</p>
        <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
          Ош <FiChevronDown size={20} />
        </h2>
      </div>
      <div style={{ display: 'flex', gap: '12px' }}>
        <button className="btn-icon" onClick={() => alert("Эскертмелер жок")}><FiBell /></button>
        <button className="btn-icon" onClick={() => alert("Издөө функциясы жакында кошулат")}><FiSearch /></button>
      </div>
    </div>
  );
}

function Banner() {
  const scrollToMenu = () => {
    document.getElementById('popular-menu').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #4f1012, #210a0c)',
      borderRadius: '24px',
      padding: '24px',
      marginBottom: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        gap: '6px',
        backgroundColor: '#ff3b4b',
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '0.8rem',
        fontWeight: '700',
        marginBottom: '16px'
      }}>
        🔥 КҮН АКЦИЯСЫ
      </div>
      <h2 style={{ fontSize: '2rem', lineHeight: '1.2', marginBottom: '12px' }}>
        Бешбармак<br/>жеткирүү!
      </h2>
      <p style={{ color: '#d1d1d1', marginBottom: '24px', maxWidth: '70%' }}>
        Эң даамдуу кыргыз тамактары — 45 мүнөттө эшигиңизге
      </p>
      <button 
        onClick={scrollToMenu}
        style={{
          backgroundColor: '#ff3b4b',
          color: 'white',
          border: 'none',
          padding: '14px 24px',
          borderRadius: '12px',
          fontWeight: 'bold',
          fontSize: '1rem',
          width: '100%',
          cursor: 'pointer'
        }}
      >
        Меню ачуу →
      </button>
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        fontSize: '1.5rem',
        color: 'rgba(255,255,255,0.4)',
        fontWeight: '800'
      }}>
        KG
      </div>
    </div>
  );
}

function Categories({ selectedCategory, setSelectedCategory }) {
  const cats = [
    { id: 'all', name: "Баары", desc: "Жалпы меню", icon: "🍽️", bg: "#1f1f23" },
    { id: 'meat', name: "Эт тамактары", desc: "Бешбармак, куурдак, шашлык", icon: "🍖", bg: "var(--category-1-bg)" },
    { id: 'manty', name: "Манты & Самса", desc: "Жаңы бышырылган", icon: "🥟", bg: "var(--category-2-bg)" },
    { id: 'soup', name: "Шорпо", desc: "Жылуу — сезим", icon: "🥣", bg: "var(--category-3-bg)" }
  ];

  return (
    <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '24px', scrollbarWidth: 'none' }}>
      {cats.map((cat, i) => (
        <div key={i} 
          onClick={() => setSelectedCategory(cat.id)}
          style={{
          minWidth: '140px',
          backgroundColor: cat.bg,
          padding: '16px',
          borderRadius: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          cursor: 'pointer',
          border: selectedCategory === cat.id ? '2px solid var(--primary-color)' : '2px solid transparent',
          transition: 'border 0.2s'
        }}>
          <div style={{ fontSize: '2rem' }}>{cat.icon}</div>
          <div>
            <div style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '4px' }}>{cat.name}</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>{cat.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Popular({ selectedCategory }) {
  const { cartItems, addToCart, removeFromCart, updateQuantity } = useCart();

  // Simple filtering mock
  const filteredProducts = products.filter(p => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'meat' && ['Бешбармак', 'Куурдак', 'Шашлык (5 шт)'].includes(p.name)) return true;
    if (selectedCategory === 'manty' && p.name === 'Манты (6 шт)') return true;
    if (selectedCategory === 'soup' && p.name.includes('Шорпо')) return true;
    return false;
  });

  return (
    <div id="popular-menu">
      <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        🔥 Популярдуу
      </h2>
      <div className="products-grid">
        {filteredProducts.length === 0 && (
          <p style={{ color: 'var(--text-secondary)' }}>Бул категорияда азырынча тамак жок</p>
        )}
        {filteredProducts.map(product => {
          const cartItem = cartItems.find(item => item.id === product.id);
          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div key={product.id} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              padding: '16px 0',
              borderBottom: '1px solid var(--border-color)'
            }}>
              <div style={{
                position: 'relative',
                width: '80px',
                height: '80px',
                backgroundColor: 'var(--card-bg)',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                marginRight: '16px'
              }}>
                {product.image}
                <div style={{
                  position: 'absolute',
                  bottom: '-8px',
                  right: '-8px',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  padding: '2px 6px',
                  borderRadius: '6px',
                  fontSize: '0.7rem'
                }}>
                  {product.weight}
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: '6px', marginBottom: '6px' }}>
                  {product.tags.map(tag => (
                    <span key={tag} className={`tag tag-${tag === 'Хит' ? 'hit' : tag === 'Ачуу' ? 'spicy' : 'national'}`}>
                      {tag === 'Хит' && '⭐'} {tag === 'Ачуу' && '🌶️'} {tag === 'Улуттук' && 'KG'} {tag}
                    </span>
                  ))}
                </div>
                <h3 style={{ fontSize: '1.2rem' }}>{product.name}</h3>
                <p style={{ margin: '4px 0', fontSize: '0.8rem' }}>{product.ingredients}</p>
                <div style={{ fontWeight: '800', color: 'var(--accent-gold)', fontSize: '1.1rem' }}>
                  {product.price} с
                </div>
              </div>
              <div>
                {quantity > 0 ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: 'var(--card-bg)', padding: '8px 12px', borderRadius: '12px' }}>
                    <button onClick={() => updateQuantity(product.id, -1)} style={{ color: 'var(--primary-color)' }}>
                      <FiMinus />
                    </button>
                    <span style={{ fontWeight: '700' }}>{quantity}</span>
                    <button onClick={() => updateQuantity(product.id, 1)} style={{ color: 'var(--primary-color)' }}>
                      <FiPlus />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => addToCart(product)}
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: 'var(--primary-color)',
                      color: 'white',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                      cursor: 'pointer'
                    }}
                  >
                    <FiPlus />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  return (
    <div className="container" style={{ paddingBottom: '100px' }}>
      <Header />
      <Banner />
      <Categories selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
      <Popular selectedCategory={selectedCategory} />
    </div>
  );
}
