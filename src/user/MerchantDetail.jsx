import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const menuItems = [
  { id: 1, name: '巨无霸套餐', price: 38, sales: 234, image: '🍔', specs: ['大份', '中份', '小份'] },
  { id: 2, name: '麦辣鸡腿堡', price: 22, sales: 567, image: '🍗', specs: ['辣', '不辣'] },
  { id: 3, name: '薯条', price: 12, sales: 890, image: '🍟', specs: ['大份', '中份', '小份'] },
  { id: 4, name: '可乐', price: 8, sales: 1234, image: '🥤', specs: ['大杯', '中杯', '小杯'] },
  { id: 5, name: '麦乐鸡', price: 18, sales: 456, image: '🍗', specs: ['6块', '10块', '20块'] },
  { id: 6, name: '圣代', price: 10, sales: 345, image: '🍦', specs: ['草莓味', '巧克力味', '香草味'] }
]

export function MerchantDetail({ onAddToCart }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [cart, setCart] = useState([])
  const [selectedSpec, setSelectedSpec] = useState({})

  const addToCart = (item, spec) => {
    setCart([...cart, { ...item, spec, cartId: Date.now() }])
    onAddToCart()
  }

  const handleSpecSelect = (itemId, spec) => {
    setSelectedSpec({ ...selectedSpec, [itemId]: spec })
  }

  const goToCart = () => {
    navigate('/user/cart', { state: { cart } })
  }

  return (
    <div className="merchant-detail fade-in">
      <div className="merchant-header">
        <button className="back-btn" onClick={() => navigate('/user/home')}>←</button>
        <div className="merchant-info">
          <h1>麦当劳</h1>
          <div className="merchant-meta">
            <span>⭐ 4.8</span>
            <span>月售1234</span>
            <span>⏱️ 10分钟</span>
          </div>
        </div>
      </div>

      <div className="menu-section">
        <h2 className="section-title">热销推荐</h2>
        <div className="menu-list">
          {menuItems.map(item => (
            <div key={item.id} className="menu-item">
              <div className="item-image">{item.image}</div>
              <div className="item-info">
                <h3 className="item-name">{item.name}</h3>
                <p className="item-sales">月售{item.sales}</p>
                <div className="item-specs">
                  {item.specs.map((spec, index) => (
                    <span
                      key={index}
                      className={`spec ${selectedSpec[item.id] === spec ? 'active' : ''}`}
                      onClick={() => handleSpecSelect(item.id, spec)}
                    >
                      {spec}
                    </span>
                  ))}
                </div>
                <div className="item-footer">
                  <span className="item-price">¥{item.price}</span>
                  <button
                    className="add-btn"
                    onClick={() => selectedSpec[item.id] && addToCart(item, selectedSpec[item.id])}
                    disabled={!selectedSpec[item.id]}
                  >
                    {selectedSpec[item.id] ? '+' : '选规格'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {cart.length > 0 && (
        <div className="cart-bar" onClick={goToCart}>
          <div className="cart-icon-wrapper">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{cart.length}</span>
          </div>
          <div className="cart-info">
            <span className="cart-total">¥{cart.reduce((sum, item) => sum + item.price, 0)}</span>
            <span className="cart-text">去结算</span>
          </div>
        </div>
      )}

      <style>{`
        .merchant-detail {
          padding-bottom: 80px;
        }
        .merchant-header {
          background: linear-gradient(135deg, #1E88E5 0%, #1565C0 100%);
          padding: 20px 16px;
          color: white;
          position: relative;
        }
        .back-btn {
          background: none;
          border: none;
          color: white;
          font-size: 24px;
          cursor: pointer;
          padding: 8px;
          margin-left: -8px;
        }
        .merchant-info h1 {
          font-size: 24px;
          margin: 12px 0 8px;
        }
        .merchant-meta {
          display: flex;
          gap: 16px;
          font-size: 14px;
          opacity: 0.9;
        }
        .menu-section {
          padding: 20px 16px;
        }
        .section-title {
          font-size: 18px;
          font-weight: 600;
          color: #333;
          margin-bottom: 16px;
        }
        .menu-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .menu-item {
          background: white;
          border-radius: 12px;
          padding: 16px;
          display: flex;
          gap: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .item-image {
          font-size: 48px;
          flex-shrink: 0;
        }
        .item-info {
          flex: 1;
        }
        .item-name {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin-bottom: 4px;
        }
        .item-sales {
          font-size: 12px;
          color: #999;
          margin-bottom: 8px;
        }
        .item-specs {
          display: flex;
          gap: 8px;
          margin-bottom: 12px;
          flex-wrap: wrap;
        }
        .spec {
          padding: 4px 12px;
          background: #F5F7FA;
          border: 1px solid #E0E0E0;
          border-radius: 16px;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .spec.active {
          background: #E3F2FD;
          border-color: #1E88E5;
          color: #1E88E5;
        }
        .item-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .item-price {
          font-size: 20px;
          font-weight: 600;
          color: #FF5722;
        }
        .add-btn {
          padding: 8px 20px;
          background: linear-gradient(135deg, #1E88E5, #1565C0);
          color: white;
          border: none;
          border-radius: 20px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .add-btn:hover {
          transform: scale(1.05);
        }
        .add-btn:disabled {
          background: #E0E0E0;
          cursor: not-allowed;
          transform: none;
        }
        .cart-bar {
          position: fixed;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 430px;
          background: white;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
          cursor: pointer;
          z-index: 50;
        }
        .cart-icon-wrapper {
          position: relative;
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #1E88E5, #1565C0);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cart-icon {
          font-size: 24px;
        }
        .cart-count {
          position: absolute;
          top: -4px;
          right: -4px;
          background: #FF5722;
          color: white;
          font-size: 12px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 10px;
          min-width: 20px;
          text-align: center;
        }
        .cart-info {
          flex: 1;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .cart-total {
          font-size: 20px;
          font-weight: 600;
          color: #FF5722;
        }
        .cart-text {
          font-size: 14px;
          color: #666;
        }
      `}</style>
    </div>
  )
}