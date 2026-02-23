import { useState } from 'react'

const orders = [
  {
    id: '202402231234567',
    merchant: '麦当劳',
    status: 'completed',
    statusText: '已完成',
    items: [
      { name: '巨无霸套餐', spec: '大份', price: 38 },
      { name: '可乐', spec: '大杯', price: 8 }
    ],
    total: 46,
    time: '12:30',
    date: '2024-02-23'
  },
  {
    id: '202402221234568',
    merchant: '星巴克',
    status: 'pending',
    statusText: '待取餐',
    items: [
      { name: '拿铁咖啡', spec: '大杯', price: 35 }
    ],
    total: 35,
    time: '14:20',
    date: '2024-02-22'
  },
  {
    id: '202402211234569',
    merchant: '喜茶',
    status: 'cancelled',
    statusText: '已取消',
    items: [
      { name: '多肉葡萄', spec: '大杯', price: 28 }
    ],
    total: 28,
    time: '15:00',
    date: '2024-02-21'
  }
]

export function Orders() {
  const [activeTab, setActiveTab] = useState('all')

  const tabs = [
    { id: 'all', label: '全部' },
    { id: 'pending', label: '待取餐' },
    { id: 'completed', label: '已完成' },
    { id: 'cancelled', label: '已取消' }
  ]

  const filteredOrders = activeTab === 'all'
    ? orders
    : orders.filter(order => order.status === activeTab)

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#FF9800'
      case 'completed': return '#4CAF50'
      case 'cancelled': return '#999'
      default: return '#1E88E5'
    }
  }

  return (
    <div className="orders-page fade-in">
      <div className="orders-header">
        <h1>我的订单</h1>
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
              <div className="merchant-name">{order.merchant}</div>
              <div
                className="order-status"
                style={{ color: getStatusColor(order.status) }}
              >
                {order.statusText}
              </div>
            </div>
            <div className="order-items">
              {order.items.map((item, index) => (
                <div key={index} className="order-item">
                  <span className="item-name">{item.name}</span>
                  <span className="item-spec">{item.spec}</span>
                  <span className="item-price">¥{item.price}</span>
                </div>
              ))}
            </div>
            <div className="order-footer">
              <div className="order-info">
                <span className="order-time">{order.date} {order.time}</span>
                <span className="order-id">订单号: {order.id}</span>
              </div>
              <div className="order-total">
                <span className="total-label">实付</span>
                <span className="total-value">¥{order.total}</span>
              </div>
            </div>
            {order.status === 'pending' && (
              <div className="order-actions">
                <button className="action-btn secondary">取消订单</button>
                <button className="action-btn primary">确认收货</button>
              </div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        .orders-page {
          min-height: 100vh;
          background: #F5F7FA;
          padding-bottom: 20px;
        }
        .orders-header {
          background: white;
          padding: 20px 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .orders-header h1 {
          font-size: 20px;
          font-weight: 600;
          color: #333;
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
        .merchant-name {
          font-size: 16px;
          font-weight: 600;
          color: #333;
        }
        .order-status {
          font-size: 14px;
          font-weight: 500;
        }
        .order-items {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 12px;
        }
        .order-item {
          display: flex;
          gap: 12px;
          font-size: 14px;
        }
        .item-name {
          color: #333;
          flex: 1;
        }
        .item-spec {
          color: #999;
        }
        .item-price {
          color: #FF5722;
          font-weight: 600;
        }
        .order-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 12px;
          border-top: 1px solid #F0F0F0;
        }
        .order-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .order-time {
          font-size: 12px;
          color: #999;
        }
        .order-id {
          font-size: 12px;
          color: #CCC;
        }
        .order-total {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .total-label {
          font-size: 12px;
          color: #666;
        }
        .total-value {
          font-size: 18px;
          font-weight: 600;
          color: #FF5722;
        }
        .order-actions {
          display: flex;
          gap: 12px;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid #F0F0F0;
        }
        .action-btn {
          flex: 1;
          padding: 10px;
          border-radius: 8px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .action-btn.secondary {
          background: #F5F7FA;
          color: #666;
          border: 1px solid #E0E0E0;
        }
        .action-btn.primary {
          background: linear-gradient(135deg, #1E88E5, #1565C0);
          color: white;
          border: none;
        }
        .action-btn:hover {
          transform: translateY(-1px);
        }
      `}</style>
    </div>
  )
}