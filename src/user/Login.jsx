import { useNavigate } from 'react-router-dom'

export function Login({ onLogin }) {
  const navigate = useNavigate()

  const handleLogin = () => {
    onLogin()
    navigate('/user/home')
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>园区点餐</h1>
          <p>欢迎回来</p>
        </div>
        <div className="login-form">
          <div className="form-group">
            <label>手机号/工号</label>
            <input type="text" placeholder="请输入手机号或工号" />
          </div>
          <div className="form-group">
            <label>验证码</label>
            <div className="code-input">
              <input type="text" placeholder="请输入验证码" />
              <button className="code-btn">获取验证码</button>
            </div>
          </div>
          <button className="btn btn-primary login-btn" onClick={handleLogin}>
            登录
          </button>
          <div className="login-tips">
            <p>支持企业餐补账户绑定</p>
            <p>园区一卡通 / 微信 / 支付宝</p>
          </div>
        </div>
      </div>
      <style>{`
        .login-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #1E88E5 0%, #1565C0 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .login-container {
          background: white;
          border-radius: 20px;
          padding: 40px 32px;
          width: 100%;
          max-width: 360px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        }
        .login-header {
          text-align: center;
          margin-bottom: 40px;
        }
        .login-header h1 {
          font-size: 32px;
          color: #1E88E5;
          margin-bottom: 8px;
        }
        .login-header p {
          font-size: 16px;
          color: #666;
        }
        .form-group {
          margin-bottom: 24px;
        }
        .form-group label {
          display: block;
          font-size: 14px;
          color: #333;
          margin-bottom: 8px;
          font-weight: 500;
        }
        .form-group input {
          width: 100%;
          padding: 14px 16px;
          border: 1px solid #E0E0E0;
          border-radius: 8px;
          font-size: 16px;
          transition: all 0.2s ease;
        }
        .form-group input:focus {
          outline: none;
          border-color: #1E88E5;
          box-shadow: 0 0 0 3px rgba(30, 136, 229, 0.1);
        }
        .code-input {
          display: flex;
          gap: 12px;
        }
        .code-input input {
          flex: 1;
        }
        .code-btn {
          padding: 0 20px;
          background: #F5F7FA;
          border: 1px solid #E0E0E0;
          border-radius: 8px;
          font-size: 14px;
          color: #1E88E5;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
        }
        .code-btn:hover {
          background: #E3F2FD;
        }
        .login-btn {
          width: 100%;
          padding: 16px;
          font-size: 18px;
          margin-top: 16px;
        }
        .login-tips {
          text-align: center;
          margin-top: 32px;
          padding-top: 24px;
          border-top: 1px solid #F0F0F0;
        }
        .login-tips p {
          font-size: 12px;
          color: #999;
          margin: 4px 0;
        }
      `}</style>
    </div>
  )
}