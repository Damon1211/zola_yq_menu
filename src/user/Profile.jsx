import { useNavigate } from 'react-router-dom'

export function Profile() {
  const navigate = useNavigate()

  const menuItems = [
    { icon: '💰', label: '餐补余额', value: '¥30.00', action: () => {} },
    { icon: '📍', label: '地址管理', action: () => {} },
    { icon: '🧾', label: '发票信息', action: () => {} },
    { icon: '📊', label: '消费记录', action: () => {} },
    { icon: '⚙️', label: '设置', action: () => {} },
    { icon: '📞', label: '客服中心', action: () => {} },
    { icon: 'ℹ️', label: '关于我们', action: () => {} }
  ]

  return (
    <div className="profile-page fade-in">
      <div className="profile-header">
        <div className="avatar">
          <span className="avatar-icon">👤</span>
        </div>
        <div className="user-info">
          <h2 className="user-name">张三</h2>
          <p className="user-id">工号: ZL2024001</p>
        </div>
        <button className="edit-btn">编辑</button>
      </div>

      <div className="balance-card">
        <div className="balance-info">
          <span className="balance-label">餐补余额</span>
          <span className="balance-value">¥30.00</span>
        </div>
        <div className="balance-tip">每月1日发放，当月有效</div>
      </div>

      <div className="menu-list">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-item" onClick={item.action}>
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
            {item.value && <span className="menu-value">{item.value}</span>}
            <span className="menu-arrow">›</span>
          </div>
        ))}
      </div>

      <button className="logout-btn">退出登录</button>

      <style>{`
        .profile-page {
          min-height: 100vh;
          background: #F5F7FA;
          padding-bottom: 20px;
        }
        .profile-header {
          background: linear-gradient(135deg, #1E88E5 0%, #1565C0 100%);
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
        .user-info {
          flex: 1;
        }
        .user-name {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 4px;
        }
        .user-id {
          font-size: 14px;
          opacity: 0.8;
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
          margin-bottom: 8px;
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
        .balance-tip {
          font-size: 12px;
          color: #999;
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
        .menu-value {
          font-size: 15px;
          color: #FF5722;
          font-weight: 600;
          margin-right: 8px;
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