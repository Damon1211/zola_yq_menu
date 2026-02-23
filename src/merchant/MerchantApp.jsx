import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { MerchantOrders } from './MerchantOrders'
import { MerchantMenu } from './MerchantMenu'
import { MerchantStats } from './MerchantStats'
import { MerchantProfile } from './MerchantProfile'

export function MerchantApp() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavigate = (path) => {
    navigate(path)
  }

  const showBottomNav = !location.pathname.includes('detail')

  return (
    <div className="merchant-app">
      <Routes>
        <Route path="/" element={<MerchantOrders />} />
        <Route path="/orders" element={<MerchantOrders />} />
        <Route path="/menu" element={<MerchantMenu />} />
        <Route path="/stats" element={<MerchantStats />} />
        <Route path="/profile" element={<MerchantProfile />} />
      </Routes>

      {showBottomNav && (
        <div className="bottom-nav">
          <div className={`nav-item ${location.pathname === '/merchant/orders' || location.pathname === '/merchant' ? 'active' : ''}`} onClick={() => handleNavigate('/merchant/orders')}>
            <span className="nav-icon">📋</span>
            <span className="nav-label">接单</span>
          </div>
          <div className={`nav-item ${location.pathname === '/merchant/menu' ? 'active' : ''}`} onClick={() => handleNavigate('/merchant/menu')}>
            <span className="nav-icon">🍔</span>
            <span className="nav-label">菜品</span>
          </div>
          <div className={`nav-item ${location.pathname === '/merchant/stats' ? 'active' : ''}`} onClick={() => handleNavigate('/merchant/stats')}>
            <span className="nav-icon">📊</span>
            <span className="nav-label">统计</span>
          </div>
          <div className={`nav-item ${location.pathname === '/merchant/profile' ? 'active' : ''}`} onClick={() => handleNavigate('/merchant/profile')}>
            <span className="nav-icon">👤</span>
            <span className="nav-label">我的</span>
          </div>
        </div>
      )}

      <style>{`
        .merchant-app {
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
          color: #4CAF50;
        }
        .nav-item.active .nav-icon {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  )
}