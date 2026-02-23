import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { UserHome } from './UserHome'
import { MerchantDetail } from './MerchantDetail'
import { Cart } from './Cart'
import { Orders } from './Orders'
import { Profile } from './Profile'
import { Login } from './Login'
import { useState } from 'react'

export function UserApp() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isLoggedIn, setIsLoggedIn] = useState(true)
  const [cartCount, setCartCount] = useState(0)

  const handleNavigate = (path) => {
    navigate(path)
  }

  const showBottomNav = !['/user/login', '/user/cart'].includes(location.pathname)

  return (
    <div className="user-app">
      <Routes>
        <Route path="/" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
        <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
        <Route path="/home" element={<UserHome onAddToCart={() => setCartCount(c => c + 1)} />} />
        <Route path="/merchant/:id" element={<MerchantDetail onAddToCart={() => setCartCount(c => c + 1)} />} />
        <Route path="/cart" element={<Cart onClearCart={() => setCartCount(0)} />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>

      {showBottomNav && (
        <div className="bottom-nav">
          <div className={`nav-item ${location.pathname === '/user/home' ? 'active' : ''}`} onClick={() => handleNavigate('/user/home')}>
            <span className="nav-icon">🏠</span>
            <span className="nav-label">首页</span>
          </div>
          <div className={`nav-item ${location.pathname === '/user/orders' ? 'active' : ''}`} onClick={() => handleNavigate('/user/orders')}>
            <span className="nav-icon">📋</span>
            <span className="nav-label">订单</span>
          </div>
          <div className={`nav-item ${location.pathname === '/user/profile' ? 'active' : ''}`} onClick={() => handleNavigate('/user/profile')}>
            <span className="nav-icon">👤</span>
            <span className="nav-label">我的</span>
          </div>
        </div>
      )}

      <style>{`
        .user-app {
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