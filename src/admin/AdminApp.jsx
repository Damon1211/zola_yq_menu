import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { AdminDashboard } from './AdminDashboard'
import { AdminMerchants } from './AdminMerchants'
import { AdminOrders } from './AdminOrders'
import { AdminSettings } from './AdminSettings'

export function AdminApp() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavigate = (path) => {
    navigate(path)
  }

  const showBottomNav = true

  return (
    <div className="admin-app">
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/merchants" element={<AdminMerchants />} />
        <Route path="/orders" element={<AdminOrders />} />
        <Route path="/settings" element={<AdminSettings />} />
      </Routes>

      {showBottomNav && (
        <div className="bottom-nav">
          <div className={`nav-item ${location.pathname === '/admin/dashboard' || location.pathname === '/admin' ? 'active' : ''}`} onClick={() => handleNavigate('/admin/dashboard')}>
            <span className="nav-icon">📊</span>
            <span className="nav-label">数据大屏</span>
          </div>
          <div className={`nav-item ${location.pathname === '/admin/merchants' ? 'active' : ''}`} onClick={() => handleNavigate('/admin/merchants')}>
            <span className="nav-icon">🏪</span>
            <span className="nav-label">商户管理</span>
          </div>
          <div className={`nav-item ${location.pathname === '/admin/orders' ? 'active' : ''}`} onClick={() => handleNavigate('/admin/orders')}>
            <span className="nav-icon">📋</span>
            <span className="nav-label">订单管理</span>
          </div>
          <div className={`nav-item ${location.pathname === '/admin/settings' ? 'active' : ''}`} onClick={() => handleNavigate('/admin/settings')}>
            <span className="nav-icon">⚙️</span>
            <span className="nav-label">系统设置</span>
          </div>
        </div>
      )}

      <style>{`
        .admin-app {
          min-height: 100vh;
          padding-bottom: ${showBottomNav ? '70px' : '0'};
        }
        .bottom-nav {
          position: fixed;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 430px;
          background: white;
          display: flex;
          justify-content: space-around;
          padding: 12px 0;
          box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
          z-index: 100;
        }
        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .nav-icon {
          font-size: 24px;
          margin-bottom: 4px;
        }
        .nav-label {
          font-size: 12px;
          color: #999;
        }
        .nav-item.active .nav-label {
          color: #1E88E5;
        }
        .nav-item.active .nav-icon {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  )
}