export function MerchantStats() {
  const stats = {
    today: {
      orders: 45,
      revenue: 1256,
      avgOrder: 27.9,
      completed: 42
    },
    yesterday: {
      orders: 52,
      revenue: 1434,
      avgOrder: 27.6,
      completed: 50
    },
    month: {
      orders: 1234,
      revenue: 34567,
      avgOrder: 28.0,
      completed: 1198
    }
  }

  const topItems = [
    { name: '可乐', sales: 234, revenue: 1872 },
    { name: '薯条', sales: 189, revenue: 2268 },
    { name: '麦辣鸡腿堡', sales: 156, revenue: 3432 },
    { name: '巨无霸套餐', sales: 98, revenue: 3724 }
  ]

  return (
    <div className="merchant-stats fade-in">
      <div className="stats-header">
        <h1>数据统计</h1>
        <div className="date-selector">
          <span className="date-label">2024年2月</span>
          <span className="date-arrow">▼</span>
        </div>
      </div>

      <div className="stats-tabs">
        <div className="stat-tab active">今日</div>
        <div className="stat-tab">昨日</div>
        <div className="stat-tab">本月</div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <span className="stat-label">订单数</span>
            <span className="stat-value">{stats.today.orders}</span>
          </div>
          <div className="stat-change positive">+12%</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <span className="stat-label">营业额</span>
            <span className="stat-value">¥{stats.today.revenue}</span>
          </div>
          <div className="stat-change positive">+8%</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <span className="stat-label">客单价</span>
            <span className="stat-value">¥{stats.today.avgOrder}</span>
          </div>
          <div className="stat-change negative">-3%</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <span className="stat-label">完成率</span>
            <span className="stat-value">{Math.round(stats.today.completed / stats.today.orders * 100)}%</span>
          </div>
          <div className="stat-change positive">+5%</div>
        </div>
      </div>

      <div className="chart-section">
        <h2 className="section-title">销售趋势</h2>
        <div className="chart-placeholder">
          <div className="chart-bars">
            {[65, 45, 78, 52, 89, 67, 72, 58, 84, 91, 76, 68].map((height, index) => (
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

      <div className="top-items-section">
        <h2 className="section-title">热销菜品</h2>
        <div className="top-items-list">
          {topItems.map((item, index) => (
            <div key={index} className="top-item">
              <div className="item-rank">{index + 1}</div>
              <div className="item-info">
                <span className="item-name">{item.name}</span>
                <span className="item-sales">销量{item.sales}</span>
              </div>
              <div className="item-revenue">¥{item.revenue}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .merchant-stats {
          min-height: 100vh;
          background: #F5F7FA;
          padding-bottom: 20px;
        }
        .stats-header {
          background: white;
          padding: 20px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .stats-header h1 {
          font-size: 20px;
          font-weight: 600;
          color: #333;
        }
        .date-selector {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 14px;
          color: #666;
          cursor: pointer;
        }
        .date-arrow {
          font-size: 10px;
        }
        .stats-tabs {
          background: white;
          display: flex;
          padding: 0 16px;
          border-bottom: 1px solid #F0F0F0;
        }
        .stat-tab {
          flex: 1;
          padding: 16px 0;
          text-align: center;
          font-size: 14px;
          color: #666;
          cursor: pointer;
          position: relative;
          transition: color 0.2s ease;
        }
        .stat-tab.active {
          color: #4CAF50;
          font-weight: 600;
        }
        .stat-tab.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 3px;
          background: #4CAF50;
          border-radius: 2px;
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
          color: #999;
        }
        .stat-value {
          font-size: 20px;
          font-weight: 600;
          color: #333;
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
        .stat-change.negative {
          color: #F44336;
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
          background: linear-gradient(180deg, #4CAF50 0%, #81C784 100%);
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
        .top-items-section {
          background: white;
          margin: 0 16px;
          padding: 16px;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .top-items-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .top-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .item-rank {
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
        .item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .item-name {
          font-size: 14px;
          color: #333;
          font-weight: 500;
        }
        .item-sales {
          font-size: 12px;
          color: #999;
        }
        .item-revenue {
          font-size: 16px;
          font-weight: 600;
          color: #FF5722;
        }
      `}</style>
    </div>
  )
}