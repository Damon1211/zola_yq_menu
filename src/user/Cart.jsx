import { useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'

export function Cart({ onClearCart }) {
  const navigate = useNavigate()
  const location = useLocation()
  const cart = location.state?.cart || []
  const [selectedAddress, setSelectedAddress] = useState('科技园区A栋12层1205工位')
  const [paymentMethod, setPaymentMethod] = useState('meal')

  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0)
  const mealAllowance = 30
  const actualPay = Math.max(0, totalAmount - mealAllowance)

  const handleSubmitOrder = () => {
    alert('订单提交成功！')
    onClearCart()
    navigate('/user/orders')
  }

  return (
    <div className="cart-page fade-in">
      <div className="cart-header">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        <h1>确认订单</h1>
      </div>

      <div className="cart-content">
        <div className="section">
          <h2 className="section-title">订单明细</h2>
          <div className="order-items">
            {cart.map((item, index) => (
              <div key={index} className="order-item">
                <div className="item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-spec">{item.spec}</span>
                </div>
                <span className="item-price">¥{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="section">
          <h2 className="section-title">优惠抵扣</h2>
          <div className="discount-item">
            <span className="discount-label">企业餐补</span>
            <span className="discount-value">-¥{mealAllowance}</span>
          </div>
        </div>

        <div className="section">
          <h2 className="section-title">配送信息</h2>
          <div className="address-card">
            <div className="address-icon">📍</div>
            <div className="address-info">
              <p className="address-text">{selectedAddress}</p>
              <span className="address-tag">工位</span>
            </div>
          </div>
          <div className="delivery-time">
            <span className="time-label">配送时间</span>
            <span className="time-value">预计12:30送达</span>
          </div>
        </div>

        <div className="section">
          <h2 className="section-title">支付方式</h2>
          <div className="payment-methods">
            <div
              className={`payment-item ${paymentMethod === 'meal' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('meal')}
            >
              <span className="payment-icon">💳</span>
              <span className="payment-name">餐补优先</span>
              <span className="payment-check">{paymentMethod === 'meal' ? '✓' : ''}</span>
            </div>
            <div
              className={`payment-item ${paymentMethod === 'wechat' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('wechat')}
            >
              <span className="payment-icon">💚</span>
              <span className="payment-name">微信支付</span>
              <span className="payment-check">{paymentMethod === 'wechat' ? '✓' : ''}</span>
            </div>
            <div
              className={`payment-item ${paymentMethod === 'alipay' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('alipay')}
            >
              <span className="payment-icon">💙</span>
              <span className="payment-name">支付宝</span>
              <span className="payment-check">{paymentMethod === 'alipay' ? '✓' : ''}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="cart-footer">
        <div className="price-info">
          <span className="price-label">实付</span>
          <span className="price-value">¥{actualPay}</span>
        </div>
        <button className="submit-btn" onClick={handleSubmitOrder}>
          提交订单
        </button>
      </div>

      <style>{`
        .cart-page {
          min-height: 100vh;
          background: #F5F7FA;
          padding-bottom: 80px;
        }
        .cart-header {
          background: white;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .back-btn {
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          padding: 4px;
          margin-left: -8px;
        }
        .cart-header h1 {
          font-size: 18px;
          font-weight: 600;
        }
        .cart-content {
          padding: 16px;
        }
        .section {
          background: white;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 12px;
        }
        .section-title {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin-bottom: 16px;
        }
        .order-items {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .order-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .item-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .item-name {
          font-size: 14px;
          color: #333;
        }
        .item-spec {
          font-size: 12px;
          color: #999;
        }
        .item-price {
          font-size: 16px;
          font-weight: 600;
          color: #FF5722;
        }
        .discount-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .discount-label {
          font-size: 14px;
          color: #333;
        }
        .discount-value {
          font-size: 16px;
          font-weight: 600;
          color: #FF5722;
        }
        .address-card {
          display: flex;
          gap: 12px;
          padding: 12px;
          background: #F5F7FA;
          border-radius: 8px;
        }
        .address-icon {
          font-size: 24px;
        }
        .address-info {
          flex: 1;
        }
        .address-text {
          font-size: 14px;
          color: #333;
          margin-bottom: 4px;
        }
        .address-tag {
          font-size: 12px;
          color: #1E88E5;
          background: #E3F2FD;
          padding: 2px 8px;
          border-radius: 4px;
        }
        .delivery-time {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid #F0F0F0;
        }
        .time-label {
          font-size: 14px;
          color: #666;
        }
        .time-value {
          font-size: 14px;
          color: #333;
        }
        .payment-methods {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .payment-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border: 1px solid #E0E0E0;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .payment-item.active {
          border-color: #1E88E5;
          background: #E3F2FD;
        }
        .payment-icon {
          font-size: 20px;
        }
        .payment-name {
          flex: 1;
          font-size: 14px;
          color: #333;
        }
        .payment-check {
          font-size: 18px;
          color: #1E88E5;
        }
        .cart-footer {
          position: fixed;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 430px;
          background: white;
          padding: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
          z-index: 50;
        }
        .price-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .price-label {
          font-size: 12px;
          color: #999;
        }
        .price-value {
          font-size: 24px;
          font-weight: 600;
          color: #FF5722;
        }
        .submit-btn {
          padding: 12px 32px;
          background: linear-gradient(135deg, #1E88E5, #1565C0);
          color: white;
          border: none;
          border-radius: 24px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(30, 136, 229, 0.4);
        }
      `}</style>
    </div>
  )
}