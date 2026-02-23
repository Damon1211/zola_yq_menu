import { useState } from 'react'

const orders = [
  {
    id: 'ORD20240223001',
    items: [
      { name: '巨无霸套餐', spec: '大份', quantity: 1 },
      { name: '可乐', spec: '大杯', quantity: 2 }
    ],
    total: 54,
    address: '科技园区A栋12层1205工位',
    phone: '138****8888',
    note: '少冰，去冰块',
    time: '12:15',
    status: 'pending'
  },
  {
    id: 'ORD20240223002',
    items: [
      { name: '麦辣鸡腿堡', spec: '辣', quantity: 2 }
    ],
    total: 44,
    address: '科技园区B栋8层803工位',
    phone: '139****6666',
    note: '多加辣',
    time: '12:20',
    status: 'pending'
  },
  {
    id: 'ORD20240223003',
    items: [
      { name: '薯条', spec: '大份', quantity: 1 }
    ],
    total: 12,
    address: '科技园区A栋15层1502工位',
    phone: '137****5555',
    note: '',
    time: '12:10',
    status: 'accepted'
  }
]

export function MerchantOrders() {
  const [activeTab, setActiveTab] = useState('pending')
  const [orderList, setOrderList] = useState(orders)

  const tabs = [
    { id: 'pending', label: '待接单', count: orderList.filter(o => o.status === 'pending').length },
    { id: 'accepted', label: '制作中', count: orderList.filter(o => o.status === 'accepted').length },
    { id: 'completed', label: '已完成' }
  ]

  const filteredOrders = orderList.filter(order => order.status === activeTab)

  const handleAcceptOrder = (orderId) => {
    setOrderList(orders.map(order =>
      order.id === orderId ? { ...order, status: 'accepted' } : order
    ))
  }

  const handleRejectOrder = (orderId) => {
    setOrderList(orders.filter(order => order.id !== orderId))
  }

  const handleCompleteOrder = (orderId) => {
    setOrderList(orders.map(order =>
      order.id === orderId ? { ...order, status: 'completed' } : order
    ))
  }

  return (
    <div className="merchant-orders fade-in">
      <div className="orders-header">
        <h1>接单管理</h1>
        <div className="new-order-badge">
          <span className="badge-icon">🔔</span>
          <span className="badge-count">{tabs[0].count}</span>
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
            {tab.count > 0 && <span className="tab-count">{tab.count}</span>}
          </div>
        ))}
      </div>

      <div className="orders-list">
        {filteredOrders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div className="order-id">{order.id}</div>
              <div className="order-time">{order.time}</div>
            </div>

            <div className="order-items">
              {order.items.map((item, index) => (
                <div key={index} className="order-item">
                  <span className="item-name">{item.name}</span>
                  <span className="item-spec">{item.spec}</span>
                  <span className="item-quantity">x{item.quantity}</span>
                </div>
              ))}
            </div>

            {order.note && (
              <div className="order-note">
                <span className="note-icon">📝</span>
                <span className="note-text">{order.note}</span>
              </div>
            )}

            <div className="order-info">
              <div className="info-row">
                <span className="info-label">📍</span>
                <span className="info-value">{order.address}</span>
              </div>
              <div className="info-row">
                <span className="info-label">📱</span>
                <span className="info-value">{order.phone}</span>
              </div>
            </div>

            <div className="order-footer">
              <div className="order-total">
                <span className="total-label">订单金额</span>
                <span className="total-value">¥{order.total}</span>
              </div>
              {activeTab === 'pending' && (
                <div className="order-actions">
                  <button
                    className="action-btn reject"
                    onClick={() => handleRejectOrder(order.id)}
                  >
                    拒单
                  </button>
                  <button
                    className="action-btn accept"
                    onClick={() => handleAcceptOrder(order.id)}
                  >
                    接单
                  </button>
                </div>
              )}
              {activeTab === 'accepted' && (
                <button
                  className="action-btn complete"
                  onClick={() => handleCompleteOrder(order.id)}
                >
                  完成出餐
                </button>
              )}
            </div>
          </div>
        ))}

        {filteredOrders.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">📭</span>
            <p className="empty-text">暂无订单</p>
          </div>
        )}
      </div>

      <style>{`
        .merchant-orders {
          min-height: 100vh;
          background: #F5F7FA;
          padding-bottom: 20px;
        }
        .orders-header {
          background: linear-gradient(135deg, #4CAF50 0%, #388E3C 100%);
          padding: 20px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: white;
        }
        .orders-header h1 {
          font-size: 20px;
          font-weight: 600;
        }
        .new-order-badge {
          position: relative;
        }
        .badge-icon {
          font-size: 24px;
        }
        .badge-count {
          position: absolute;
          top: -8px;
          right: -8px;
          background: #FF5722;
          color: white;
          font-size: 12px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 10px;
          min-width: 20px;
          text-align: center;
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
          color: #4CAF50;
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
          background: #4CAF50;
          border-radius: 2px;
        }
        .tab-count {
          margin-left: 4px;
          background: #FF5722;
          color: white;
          font-size: 11px;
          padding: 2px 6px;
          border-radius: 8px;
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
        .order-id {
          font-size: 14px;
          font-weight: 600;
          color: #333;
        }
        .order-time {
          font-size: 14px;
          color: #999;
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
        .item-quantity {
          color: #4CAF50;
          font-weight: 600;
        }
        .order-note {
          background: #FFF3E0;
          padding: 10px 12px;
          border-radius: 8px;
          margin-bottom: 12px;
          display: flex;
          gap: 8px;
        }
        .note-icon {
          font-size: 16px;
        }
        .note-text {
          flex: 1;
          font-size: 13px;
          color: #FF9800;
        }
        .order-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 12px;
        }
        .info-row {
          display: flex;
          gap: 8px;
          font-size: 13px;
        }
        .info-label {
          color: #999;
        }
        .info-value {
          color: #333;
        }
        .order-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 12px;
          border-top: 1px solid #F0F0F0;
        }
        .order-total {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .total-label {
          font-size: 12px;
          color: #666;
        }
        .total-value {
          font-size: 20px;
          font-weight: 600;
          color: #FF5722;
        }
        .order-actions {
          display: flex;
          gap: 12px;
        }
        .action-btn {
          padding: 10px 24px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .action-btn.reject {
          background: #FFEBEE;
          color: #F44336;
          border: 1px solid #FFCDD2;
        }
        .action-btn.accept {
          background: linear-gradient(135deg, #4CAF50, #388E3C);
          color: white;
          border: none;
        }
        .action-btn.complete {
          background: linear-gradient(135deg, #4CAF50, #388E3C);
          color: white;
          border: none;
          padding: 10px 32px;
        }
        .action-btn:hover {
          transform: translateY(-1px);
        }
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: #999;
        }
        .empty-icon {
          font-size: 64px;
          display: block;
          margin-bottom: 16px;
        }
        .empty-text {
          font-size: 16px;
        }
      `}</style>
    </div>
  )
}