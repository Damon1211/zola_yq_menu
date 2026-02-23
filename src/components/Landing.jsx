import { useNavigate } from 'react-router-dom'

export function Landing() {
  const navigate = useNavigate()

  return (
    <div className="landing">
      <div className="landing-header">
        <h1>园区点餐</h1>
        <p>快速 · 准确 · 省心</p>
      </div>
      <div className="landing-content">
        <div className="role-card" onClick={() => navigate('/user/home')}>
          <div className="role-icon">👤</div>
          <h3>员工端</h3>
          <p>快速点餐，享受便捷服务</p>
        </div>
        <div className="role-card" onClick={() => navigate('/merchant/orders')}>
          <div className="role-icon">🏪</div>
          <h3>商户端</h3>
          <p>高效接单，管理您的店铺</p>
        </div>
        <div className="role-card" onClick={() => navigate('/admin/dashboard')}>
          <div className="role-icon">📊</div>
          <h3>管理端</h3>
          <p>数据监控，园区运营管理</p>
        </div>
      </div>
      <style>{`
        .landing {
          min-height: 100vh;
          background: linear-gradient(135deg, #1E88E5 0%, #1565C0 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 60px 20px;
        }
        .landing-header {
          text-align: center;
          color: white;
          margin-bottom: 60px;
        }
        .landing-header h1 {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 12px;
          letter-spacing: 2px;
        }
        .landing-header p {
          font-size: 20px;
          opacity: 0.9;
        }
        .landing-content {
          width: 100%;
          max-width: 360px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .role-card {
          background: white;
          border-radius: 16px;
          padding: 32px 24px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        }
        .role-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
        }
        .role-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }
        .role-card h3 {
          font-size: 24px;
          color: #333;
          margin-bottom: 8px;
        }
        .role-card p {
          font-size: 14px;
          color: #666;
        }
      `}</style>
    </div>
  )
}