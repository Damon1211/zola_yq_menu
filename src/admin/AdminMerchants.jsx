import { useState } from 'react'

const merchants = [
  {
    id: 1,
    name: '麦当劳（科技园店）',
    category: '快餐',
    status: 'active',
    rating: 4.8,
    orders: 4567,
    revenue: 123456,
    joinDate: '2023-06-15'
  },
  {
    id: 2,
    name: '星巴克（科技园店）',
    category: '咖啡',
    status: 'active',
    rating: 4.9,
    orders: 3456,
    revenue: 98765,
    joinDate: '2023-05-20'
  },
  {
    id: 3,
    name: '喜茶（科技园店）',
    category: '饮品',
    status: 'pending',
    rating: 4.7,
    orders: 2345,
    revenue: 87654,
    joinDate: '2024-02-01'
  },
  {
    id: 4,
    name: '7-Eleven（科技园店）',
    category: '便利店',
    status: 'active',
    rating: 4.5,
    orders: 5678,
    revenue: 76543,
    joinDate: '2023-04-10'
  }
]

export function AdminMerchants() {
  const [activeTab, setActiveTab] = useState('all')
  const [merchantList, setMerchantList] = useState(merchants)

  const tabs = [
    { id: 'all', label: '全部' },
    { id: 'active', label: '营业中' },
    { id: 'pending', label: '待审核' }
  ]

  const filteredMerchants = activeTab === 'all'
    ? merchantList
    : merchantList.filter(m => m.status === activeTab)

  const handleApprove = (merchantId) => {
    setMerchantList(merchants.map(m =>
      m.id === merchantId ? { ...m, status: 'active' } : m
    ))
  }

  const handleReject = (merchantId) => {
    setMerchantList(merchants.filter(m => m.id !== merchantId))
  }

  return (
    <div className="admin-merchants fade-in">
      <div className="merchants-header">
        <h1>商户管理</h1>
        <button className="add-btn">+ 添加商户</button>
      </div>

      <div className="tabs">
        {tabs.map(tab => (
          <div
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </div>
        ))}
      </div>

      <div className="merchants-list">
        {filteredMerchants.map(merchant => (
          <div key={merchant.id} className="merchant-card">
            <div className="merchant-header">
              <div className="merchant-info">
                <h3 className="merchant-name">{merchant.name}</h3>
                <span className="merchant-category">{merchant.category}</span>
              </div>
              <div className={`merchant-status ${merchant.status}`}>
                {merchant.status === 'active' ? '营业中' : '待审核'}
              </div>
            </div>

            <div className="merchant-stats">
              <div className="stat-item">
                <span className="stat-label">评分</span>
                <span className="stat-value">⭐ {merchant.rating}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">订单</span>
                <span className="stat-value">{merchant.orders}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">营业额</span>
                <span className="stat-value">¥{merchant.revenue.toLocaleString()}</span>
              </div>
            </div>

            <div className="merchant-meta">
              <span className="join-date">入驻时间: {merchant.joinDate}</span>
            </div>

            <div className="merchant-actions">
              <button className="action-btn view">查看详情</button>
              {merchant.status === 'pending' && (
                <>
                  <button
                    className="action-btn reject"
                    onClick={() => handleReject(merchant.id)}
                  >
                    拒绝
                  </button>
                  <button
                    className="action-btn approve"
                    onClick={() => handleApprove(merchant.id)}
                  >
                    通过
                  </button>
                </>
              )}
              {merchant.status === 'active' && (
                <button className="action-btn suspend">暂停营业</button>
              )}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .admin-merchants {
          min-height: 100vh;
          background: #F5F7FA;
          padding-bottom: 20px;
        }
        .merchants-header {
          background: white;
          padding: 20px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .merchants-header h1 {
          font-size: 20px;
          font-weight: 600;
          color: #333;
        }
        .add-btn {
          padding: 8px 20px;
          background: linear-gradient(135deg, #1E88E5, #1565C0);
          color: white;
          border: none;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .add-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(30, 136, 229, 0.4);
        }
        .tabs {
          background: white;
          display: flex;
          padding: 0 16px;
          border-bottom: 1px solid #F0F0F0;
        }
        .tab {
          flex: 1;
          padding: 16px 0;
          text-align: center;
          font-size: 14px;
          color: #666;
          cursor: pointer;
          position: relative;
          transition: color 0.2s ease;
        }
        .tab.active {
          color: #1E88E5;
          font-weight: 600;
        }
        .tab.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 3px;
          background: #1E88E5;
          border-radius: 2px;
        }
        .merchants-list {
          padding: 12px 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .merchant-card {
          background: white;
          border-radius: 12px;
          padding: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .merchant-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 12px;
        }
        .merchant-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .merchant-name {
          font-size: 16px;
          font-weight: 600;
          color: #333;
        }
        .merchant-category {
          font-size: 12px;
          color: #999;
          background: #F5F7FA;
          padding: 2px 8px;
          border-radius: 4px;
          display: inline-block;
        }
        .merchant-status {
          font-size: 12px;
          padding: 4px 12px;
          border-radius: 12px;
          font-weight: 500;
        }
        .merchant-status.active {
          background: #E8F5E9;
          color: #4CAF50;
        }
        .merchant-status.pending {
          background: #FFF3E0;
          color: #FF9800;
        }
        .merchant-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 12px;
          padding-bottom: 12px;
          border-bottom: 1px solid #F0F0F0;
        }
        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .stat-label {
          font-size: 12px;
          color: #999;
        }
        .stat-value {
          font-size: 14px;
          font-weight: 600;
          color: #333;
        }
        .merchant-meta {
          margin-bottom: 12px;
        }
        .join-date {
          font-size: 12px;
          color: #999;
        }
        .merchant-actions {
          display: flex;
          gap: 8px;
        }
        .action-btn {
          flex: 1;
          padding: 10px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .action-btn.view {
          background: #E3F2FD;
          color: #1E88E5;
          border: 1px solid #BBDEFB;
        }
        .action-btn.reject {
          background: #FFEBEE;
          color: #F44336;
          border: 1px solid #FFCDD2;
        }
        .action-btn.approve {
          background: #E8F5E9;
          color: #4CAF50;
          border: 1px solid #C8E6C9;
        }
        .action-btn.suspend {
          background: #FFF3E0;
          color: #FF9800;
          border: 1px solid #FFE0B2;
        }
        .action-btn:hover {
          transform: translateY(-1px);
        }
      `}</style>
    </div>
  )
}