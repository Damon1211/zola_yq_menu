import { useNavigate } from 'react-router-dom'

export function MerchantProfile() {
  const navigate = useNavigate()

  const menuItems = [
    { icon: '💳', label: '账户管理', action: () => {} },
    { icon: '📤', label: '提现申请', action: () => {} },
    { icon: '📊', label: '对账明细', action: () => {} },
    { icon: '📄', label: '资质审核', action: () => {} },
    { icon: '⚙️', label: '店铺设置', action: () => {} },
    { icon: '📞', label: '客服中心', action: () => {} },
    { icon: 'ℹ️', label: '关于我们', action: () => {} }
  ]

  const shopInfo = {
    name: '麦当劳（科技园店）',
    rating: 4.8,
    sales: 12345,
    balance: 5678.90
  }

  return (
    <div className="merchant-profile fade-in">
      <div className="profile-header">
        <div className="avatar">
          <span className="avatar-icon">🏪</span>
        </div>
        <div className="shop-info">
          <h2 className="shop-name">{shopInfo.name}</h2>
          <div className="shop-meta">
            <span className="shop-rating">⭐ {shopInfo.rating}</span>
            <span className="shop-sales">月售{shopInfo.sales}</span>
          </div>
        </div>
        <button className="edit-btn">编辑</button>
      </div>

      <div className="balance-card">
        <div className="balance-info">
          <span className="balance-label">可提现余额</span>
          <span className="balance-value">¥{shopInfo.balance.toFixed(2)}</span>
        </div>
        <button className="withdraw-btn">立即提现</button>
      </div>

      <div className="menu-list">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-item" onClick={item.action}>
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
            <span className="menu-arrow">›</span>
          </div>
        ))}
      </div>

      <button className="logout-btn" onClick={() => navigate('/')}>退出登录</button>

      <style>{`
        .merchant-profile {
          min-height: 100vh;
          background: #F5F7FA;
          padding-bottom: 20px;
        }
        .profile-header {
          background: linear-gradient(135deg, #4CAF50 0%, #388E3C 100%);
          padding: 32px 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          color: white;
        }
        .avatar {
          width: 64px;
          height: 64px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .avatar-icon {
          font-size: 32px;
        }
        .shop-info {
          flex: 1;
        }
        .shop-name {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 8px;
        }
        .shop-meta {
          display: flex;
          gap: 16px;
          font-size: 13px;
          opacity: 0.9;
        }
        .edit-btn {
          padding: 8px 16px;
          background: rgba(255, 255, 255, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
          border-radius: 20px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .edit-btn:hover {
          background: rgba(255, 255, 255, 0.3);
        }
        .balance-card {
          background: white;
          margin: -20px 16px 16px;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          position: relative;
        }
        .balance-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        .balance-label {
          font-size: 14px;
          color: #666;
        }
        .balance-value {
          font-size: 28px;
          font-weight: 700;
          color: #FF5722;
        }
        .withdraw-btn {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #4CAF50, #388E3C);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .withdraw-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
        }
        .menu-list {
          background: white;
          margin: 0 16px;
          border-radius: 12px;
          overflow: hidden;
        }
        .menu-item {
          display: flex;
          align-items: center;
          padding: 16px;
          border-bottom: 1px solid #F0F0F0;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .menu-item:last-child {
          border-bottom: none;
        }
        .menu-item:hover {
          background: #F5F7FA;
        }
        .menu-icon {
          font-size: 20px;
          margin-right: 12px;
        }
        .menu-label {
          flex: 1;
          font-size: 15px;
          color: #333;
        }
        .menu-arrow {
          font-size: 20px;
          color: #CCC;
        }
        .logout-btn {
          width: calc(100% - 32px);
          margin: 24px 16px;
          padding: 14px;
          background: white;
          border: 1px solid #E0E0E0;
          border-radius: 12px;
          font-size: 16px;
          color: #666;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .logout-btn:hover {
          background: #F5F7FA;
          border-color: #CCC;
        }
      `}</style>
    </div>
  )
}