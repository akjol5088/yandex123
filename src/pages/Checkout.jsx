import React, { useState } from 'react';
import { FiArrowLeft, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { deliveryZones } from '../data';

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartWeight, itemsCount } = useCart();
  
  const [deliveryMethod, setDeliveryMethod] = useState('delivery'); // 'delivery' or 'pickup'
  const [selectedZone, setSelectedZone] = useState(deliveryZones[0].id);
  const [address, setAddress] = useState('');
  const [comment, setComment] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const activeZone = deliveryZones.find(z => z.id === selectedZone);
  let deliveryCost = 0;
  
  if (deliveryMethod === 'delivery' && itemsCount > 0) {
    deliveryCost = activeZone.basePrice;
    if (cartWeight > 1000) {
      const extraKgs = Math.ceil((cartWeight - 1000) / 1000);
      deliveryCost += extraKgs * 50;
    }
  }

  const finalTotal = cartTotal + deliveryCost;

  const handleOrder = () => {
    // Generate text message for WhatsApp
    let orderText = `*Жаңы буюрутма!*\n`;
    orderText += `Алуу ыкмасы: ${deliveryMethod === 'delivery' ? 'Жеткирүү 🚗' : 'Өзү алуу 🏃'}\n\n`;
    
    orderText += `*Тамактар:*\n`;
    cartItems.forEach(item => {
      orderText += `- ${item.name} x${item.quantity} (${item.price * item.quantity} с)\n`;
    });
    
    if (deliveryMethod === 'delivery') {
      orderText += `\n*Жеткирүү маалыматы:*\n`;
      orderText += `Зона: ${activeZone.name}\n`;
      orderText += `Дарек: ${address || 'Көрсөтүлгөн жок'}\n`;
      if (comment) orderText += `Эскертүү: ${comment}\n`;
    }
    
    orderText += `\n*Жалпы сумма:* ${finalTotal} с`;

    const encodedText = encodeURIComponent(orderText);
    const whatsappUrl = `https://wa.me/996557602226?text=${encodedText}`;

    // Show success modal
    setShowSuccess(true);
    
    // Redirect to WhatsApp after briefly showing success message
    setTimeout(() => {
      window.location.href = whatsappUrl;
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '100px' }}>
        <div style={{ fontSize: '4rem', marginBottom: '20px' }}>✅</div>
        <h2>Заказ кабыл алынды!</h2>
        <p>WhatsApp'ка өтүп жатабыз...</p>
      </div>
    );
  }

  if (itemsCount === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '40px' }}>
        <button className="btn-icon" onClick={() => navigate('/')} style={{ marginBottom: '20px' }}>
          <FiArrowLeft />
        </button>
        <h2>Себет бош</h2>
        <p>Азырынча эч нерсе тандай элексиз</p>
        <button className="btn-primary" onClick={() => navigate('/')} style={{ marginTop: '20px' }}>
          Менюга кайтуу
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ position: 'relative', paddingTop: '20px', paddingBottom: '100px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <button onClick={() => navigate(-1)} className="btn-icon">
          <FiArrowLeft />
        </button>
        <h2 style={{ margin: 0 }}>Заказ тариздөө</h2>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Алуу ыкмасы</h3>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div 
            onClick={() => setDeliveryMethod('delivery')}
            style={{ 
              flex: 1, 
              padding: '16px', 
              borderRadius: '16px', 
              border: `2px solid ${deliveryMethod === 'delivery' ? 'var(--primary-color)' : 'var(--card-bg)'}`,
              backgroundColor: 'var(--card-bg)',
              textAlign: 'center',
              cursor: 'pointer'
            }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🚗</div>
            <div style={{ fontWeight: '700', color: deliveryMethod === 'delivery' ? 'var(--primary-color)' : 'white' }}>Жеткирүү</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>40-60 мүн</div>
          </div>
          <div 
            onClick={() => setDeliveryMethod('pickup')}
            style={{ 
              flex: 1, 
              padding: '16px', 
              borderRadius: '16px', 
              border: `2px solid ${deliveryMethod === 'pickup' ? 'var(--primary-color)' : 'var(--card-bg)'}`,
              backgroundColor: 'var(--card-bg)',
              textAlign: 'center',
              cursor: 'pointer'
            }}
          >
            <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🏃</div>
            <div style={{ fontWeight: '700', color: deliveryMethod === 'pickup' ? 'var(--primary-color)' : 'white' }}>Өзү алуу</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>20-30 мүн</div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Заказыңыз</h3>
        {cartItems.map(item => (
          <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', backgroundColor: 'var(--card-bg)', padding: '12px', borderRadius: '16px' }}>
            <div style={{ fontSize: '2rem' }}>{item.image}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600' }}>{item.name}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.price} с x {item.quantity} шт</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
               <button onClick={() => updateQuantity(item.id, -1)} style={{ color: 'var(--primary-color)', padding: '4px' }}><FiMinus/></button>
               <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>
               <button onClick={() => updateQuantity(item.id, 1)} style={{ color: 'var(--primary-color)', padding: '4px' }}><FiPlus/></button>
               <button onClick={() => removeFromCart(item.id)} style={{ color: 'var(--text-secondary)', padding: '4px', marginLeft: '8px' }}><FiTrash2/></button>
            </div>
          </div>
        ))}
      </div>

      {deliveryMethod === 'delivery' && (
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '1.1rem', textTransform: 'uppercase', color: 'var(--text-main)', letterSpacing: '0.05em' }}>Жеткирүү дареги</h3>
          
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
            Зонаны тандаңыз
          </label>
          <select 
            value={selectedZone} 
            onChange={e => setSelectedZone(Number(e.target.value))}
            style={{
              width: '100%',
              padding: '14px 16px',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
              backgroundColor: 'var(--card-bg)',
              color: 'var(--text-main)',
              fontSize: '1rem',
              marginBottom: '16px',
              outline: 'none',
              appearance: 'none',
              fontFamily: 'inherit'
            }}
          >
            {deliveryZones.map(z => (
              <option key={z.id} value={z.id}>{z.name} (Базалык баа: {z.basePrice} с)</option>
            ))}
          </select>

          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
            Дарек
          </label>
          <input 
            type="text" 
            placeholder="Чүй пр., 123, 45-бөлмө" 
            value={address}
            onChange={e => setAddress(e.target.value)}
          />
          
          <label style={{ display: 'block', marginBottom: '8px', marginTop: '8px', fontWeight: 'bold', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>
            Эскертүү
          </label>
          <input 
            type="text" 
            placeholder="Домофон коду, кабат..." 
            value={comment}
            onChange={e => setComment(e.target.value)}
          />
        </div>
      )}

      <div style={{ 
        backgroundColor: 'var(--card-bg)', 
        padding: '20px', 
        borderRadius: '20px',
        marginBottom: '20px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Тамактардын баасы</span>
          <span>{cartTotal} с</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Жалпы салмагы</span>
          <span>{(cartWeight / 1000).toFixed(2)} кг</span>
        </div>
        {deliveryMethod === 'delivery' && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Жеткирүү баасы</span>
            <span style={{ color: 'var(--primary-color)' }}>+{deliveryCost} с</span>
          </div>
        )}
        <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '16px 0' }}></div>
        <button className="btn-primary" onClick={handleOrder}>
          ✓ Заказды тастыктоо • {finalTotal} с
        </button>
      </div>
    </div>
  );
}
