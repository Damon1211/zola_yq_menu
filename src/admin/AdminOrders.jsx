import { useState } from 'react'

const orders = [
  {
    id: 'ORD20240223001',
    merchant: '麦当劳',
    user: '张三',
    amount: 46,
    status: 'completed',
    time: '12:30',
    date: '2024-02-23'
  },
  {
    id: 'ORD20240223002',
    merchant: '星巴克',
    user: '李四',
    amount: 35,
    status: 'pending',
    time: '12:28',
    date: '2024-02-23'
  },
  {
    id: 'ORD20240223003',
    merchant: '喜茶',
    user: '王五',
    amount: 28,
    status: 'cancelled',
    time: '12:25',
    date: '2024-02-23'
  },
  {
    id: 'ORD20240223004',
    merchant: '麦当劳',
    user: '赵六',
    amount: 54,
    status: 'completed',
    time: '12:22',
    date: '2024-02-23'
  }
]

export function AdminOrders() {
  const [activeTab, setActiveTab] = useState('all')
  const [orderList, setOrderList] = useState(orders)

  const tabs = [
    { id: 'all', label: '全部' },
    { id: 'pending', label: '进行中' },
    { id: 'completed', label: '已完成' },
    { id: 'cancelled', label: '已取消' }
  ]

  const filteredOrders = activeTab === 'all'
    ? orderList
    : orderList.filter(order => order.status === activeTab)

  const handleRefund = (orderId) => {
    setOrderList(orders.map(order =>
      order.id === orderId ? { ...order, status: 'cancelled' } : order
    ))
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#FF9800'
      case 'completed': return '#4CAF50'
      case 'cancelled': return '#999'
      default: return '#1E88E5'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return '进行中'
      case 'completed': return '已完成'
      case 'cancelled': return '已取消'
      default: return status
    }
  }

  return (
    <div className="admin-orders fade-in">
      <div className="orders-header">
        <h1>订单管理</h1>
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="搜索订单号" />
        </div>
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

      <div className="orders-list">
        {filteredOrders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div className="order-info">
                <span className="order-id">{order.id}</span>
                <span className="order-time">{order.date} {order.time}</span>
              </div>
              <div
                className="order-status"
                style={{ color: getStatusColor(order.status) }}
              >
                {getStatusText(order.status)}
              </div>
            </div>

            <div className="order-details">
              <div className="detail-row">
                <span className="detail-label">商户</span>
                <span className="detail-value">{order.merchant}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">用户</span>
                <span className="detail-value">{order.user}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">金额</span>
                <span className="detail-value amount">¥{order.amount}</span>
              </div>
            </div>

            <div className="order-actions">
              <button className="action-btn view">查看详情</button>
              {order.status === 'pending' && (
                <button
                  className="action-btn refund"
                  onClick={() => handleRefund(order.id)}
                >
                  退款处理
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .admin-orders {
          min-height: 100vh;
          background: #F5F7FA;
          padding-bottom: 20px;
        }
        .orders-header {
          background: white;
          padding: 20px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .orders-header h1 {
          font-size: 20px;
          font-weight: 600;
          color: #333;
        }
        .search-box {
          display: flex;
          align-items: center;
          background: #F5F7FA;
          border-radius: 20px;
          padding: 8px 16px;
          border: 1px solid #E0E0E0;
        }
        .search-icon {
          margin-right: 8px;
          color: #999;
        }
        .search-box input {
          border: none;
          outline: none;
          font-size: 14px;
          background: transparent;
          width: 120px;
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
        .orders-list {
          padding: 12px 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .order-card {
          background: white;
          border-radius: 12px;
          padding: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          padding-bottom: 12px;
          border-bottom: 1px solid #F0F0F0;
        }
        .order-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .order-id {
          font-size: 14px;
          font-weight: 600;
          color: #333;
        }
        .order-time {
          font-size: 12px;
          color: #999;
        }
        .order-status {
          font-size: 13px;
          font-weight: 500;
        }
        .order-details {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 12px;
        }
        .detail-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .detail-label {
          font-size: 13px;
          color: #999;
        }
        .detail-value {
          font-size: 14px;
          color: #333;
        }
        .detail-value.amount {
          font-size: 16px;
          font-weight: 600;
          color: #FF5722;
        }
        .order-actions {
          display: flex;
          gap: 12px;
        }
        .action-btn {
          flex: 1;
          padding: 10px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .action-btn.view {
          background: #E3F2FD;
          color: #1E88E5;
          border: 1px solid #BBDEFB;
        }
        .action-btn.refund {
          background: #FFEBEE;
          color: #F44336;
          border: 1px solid #FFCDD2;
        }
        .action-btn:hover {
          transform: translateY(-1px);
        }
      `}</style>
    </div>
  )
}