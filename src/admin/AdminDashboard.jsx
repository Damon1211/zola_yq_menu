export function AdminDashboard() {
  const stats = {
    totalRevenue: 1234567,
    todayRevenue: 45678,
    totalOrders: 123456,
    todayOrders: 456,
    totalUsers: 5678,
    activeMerchants: 89
  }

  const topMerchants = [
    { name: '麦当劳', revenue: 123456, orders: 4567 },
    { name: '星巴克', revenue: 98765, orders: 3456 },
    { name: '喜茶', revenue: 87654, orders: 2345 },
    { name: '7-Eleven', revenue: 76543, orders: 5678 }
  ]

  const recentOrders = [
    { id: 'ORD001', merchant: '麦当劳', amount: 46, time: '12:30', status: 'completed' },
    { id: 'ORD002', merchant: '星巴克', amount: 35, time: '12:28', status: 'completed' },
    { id: 'ORD003', merchant: '喜茶', amount: 28, time: '12:25', status: 'pending' },
    { id: 'ORD004', merchant: '麦当劳', amount: 54, time: '12:22', status: 'completed' }
  ]

  return (
    <div className="admin-dashboard fade-in">
      <div className="dashboard-header">
        <h1>数据大屏</h1>
        <div className="date-info">
          <span className="date-label">2024年2月23日</span>
          <span className="time-label">14:30</span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <span className="stat-label">今日营业额</span>
            <span className="stat-value">¥{stats.todayRevenue.toLocaleString()}</span>
          </div>
          <div className="stat-change positive">+12.5%</div>
        </div>

        <div className="stat-card secondary">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <span className="stat-label">今日订单</span>
            <span className="stat-value">{stats.todayOrders}</span>
          </div>
          <div className="stat-change positive">+8.3%</div>
        </div>

        <div className="stat-card tertiary">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <span className="stat-label">活跃用户</span>
            <span className="stat-value">{stats.totalUsers}</span>
          </div>
          <div className="stat-change positive">+5.2%</div>
        </div>

        <div className="stat-card quaternary">
          <div className="stat-icon">🏪</div>
          <div className="stat-info">
            <span className="stat-label">活跃商户</span>
            <span className="stat-value">{stats.activeMerchants}</span>
          </div>
          <div className="stat-change neutral">0%</div>
        </div>
      </div>

      <div className="chart-section">
        <h2 className="section-title">消费趋势</h2>
        <div className="chart-placeholder">
          <div className="chart-bars">
            {[45, 62, 78, 52, 89, 67, 72, 58, 84, 91, 76, 68].map((height, index) => (
              <div key={index} className="chart-bar" style={{ height: `${height}%` }}>
                <span className="bar-label">{index + 9}</span>
              </div>
            ))}
          </div>
          <div className="chart-labels">
            <span>9:00</span>
            <span>12:00</span>
            <span>15:00</span>
            <span>18:00</span>
          </div>
        </div>
      </div>

      <div className="top-merchants-section">
        <h2 className="section-title">热门商户</h2>
        <div className="top-merchants-list">
          {topMerchants.map((merchant, index) => (
            <div key={index} className="merchant-item">
              <div className="merchant-rank">{index + 1}</div>
              <div className="merchant-info">
                <span className="merchant-name">{merchant.name}</span>
                <span className="merchant-orders">订单{merchant.orders}</span>
              </div>
              <div className="merchant-revenue">¥{merchant.revenue.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="recent-orders-section">
        <h2 className="section-title">实时订单</h2>
        <div className="recent-orders-list">
          {recentOrders.map((order, index) => (
            <div key={index} className="order-item">
              <div className="order-info">
                <span className="order-merchant">{order.merchant}</span>
                <span className="order-id">{order.id}</span>
              </div>
              <div className="order-meta">
                <span className="order-time">{order.time}</span>
                <span className={`order-status ${order.status}`}>
                  {order.status === 'completed' ? '已完成' : '进行中'}
                </span>
              </div>
              <div className="order-amount">¥{order.amount}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .admin-dashboard {
          min-height: 100vh;
          background: #F5F7FA;
          padding-bottom: 20px;
        }
        .dashboard-header {
          background: linear-gradient(135deg, #1E88E5 0%, #1565C0 100%);
          padding: 20px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: white;
        }
        .dashboard-header h1 {
          font-size: 20px;
          font-weight: 600;
        }
        .date-info {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 2px;
        }
        .date-label {
          font-size: 12px;
          opacity: 0.9;
        }
        .time-label {
          font-size: 14px;
          font-weight: 600;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          padding: 16px;
        }
        .stat-card {
          background: white;
          border-radius: 12px;
          padding: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          position: relative;
        }
        .stat-card.primary {
          background: linear-gradient(135deg, #1E88E5, #1565C0);
          color: white;
        }
        .stat-card.secondary {
          background: linear-gradient(135deg, #4CAF50, #388E3C);
          color: white;
        }
        .stat-card.tertiary {
          background: linear-gradient(135deg, #FF9800, #F57C00);
          color: white;
        }
        .stat-card.quaternary {
          background: linear-gradient(135deg, #9C27B0, #7B1FA2);
          color: white;
        }
        .stat-icon {
          font-size: 24px;
          margin-bottom: 12px;
        }
        .stat-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .stat-label {
          font-size: 12px;
          opacity: 0.9;
        }
        .stat-value {
          font-size: 20px;
          font-weight: 600;
        }
        .stat-change {
          position: absolute;
          top: 16px;
          right: 16px;
          font-size: 12px;
          font-weight: 600;
        }
        .stat-change.positive {
          color: #4CAF50;
        }
        .stat-card.primary .stat-change,
        .stat-card.secondary .stat-change,
        .stat-card.tertiary .stat-change,
        .stat-card.quaternary .stat-change {
          color: white;
        }
        .stat-change.neutral {
          color: #999;
        }
        .chart-section {
          background: white;
          margin: 0 16px 12px;
          padding: 16px;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .section-title {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin-bottom: 16px;
        }
        .chart-placeholder {
          padding: 20px 0;
        }
        .chart-bars {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          height: 120px;
          margin-bottom: 12px;
        }
        .chart-bar {
          flex: 1;
          background: linear-gradient(180deg, #1E88E5 0%, #64B5F6 100%);
          border-radius: 4px 4px 0 0;
          margin: 0 2px;
          position: relative;
          min-height: 20px;
        }
        .bar-label {
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 10px;
          color: #999;
        }
        .chart-labels {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #999;
        }
        .top-merchants-section {
          background: white;
          margin: 0 16px 12px;
          padding: 16px;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .top-merchants-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .merchant-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .merchant-rank {
          width: 24px;
          height: 24px;
          background: #FF9800;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 600;
        }
        .merchant-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .merchant-name {
          font-size: 14px;
          color: #333;
          font-weight: 500;
        }
        .merchant-orders {
          font-size: 12px;
          color: #999;
        }
        .merchant-revenue {
          font-size: 16px;
          font-weight: 600;
          color: #FF5722;
        }
        .recent-orders-section {
          background: white;
          margin: 0 16px;
          padding: 16px;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .recent-orders-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .order-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: #F5F7FA;
          border-radius: 8px;
        }
        .order-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .order-merchant {
          font-size: 14px;
          color: #333;
          font-weight: 500;
        }
        .order-id {
          font-size: 12px;
          color: #999;
        }
        .order-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
          align-items: flex-end;
        }
        .order-time {
          font-size: 12px;
          color: #999;
        }
        .order-status {
          font-size: 11px;
          padding: 2px 8px;
          border-radius: 4px;
          font-weight: 500;
        }
        .order-status.completed {
          background: #E8F5E9;
          color: #4CAF50;
        }
        .order-status.pending {
          background: #FFF3E0;
          color: #FF9800;
        }
        .order-amount {
          font-size: 16px;
          font-weight: 600;
          color: #FF5722;
        }
      `}</style>
    </div>
  )
}