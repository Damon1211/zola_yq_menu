import { useState } from 'react'

const menuItems = [
  { id: 1, name: '巨无霸套餐', price: 38, sales: 234, status: 'active', category: '套餐' },
  { id: 2, name: '麦辣鸡腿堡', price: 22, sales: 567, status: 'active', category: '汉堡' },
  { id: 3, name: '薯条', price: 12, sales: 890, status: 'active', category: '小食' },
  { id: 4, name: '可乐', price: 8, sales: 1234, status: 'active', category: '饮品' },
  { id: 5, name: '麦乐鸡', price: 18, sales: 456, status: 'inactive', category: '小食' },
  { id: 6, name: '圣代', price: 10, sales: 345, status: 'active', category: '甜品' }
]

export function MerchantMenu() {
  const [activeTab, setActiveTab] = useState('all')
  const [items, setItems] = useState(menuItems)

  const tabs = [
    { id: 'all', label: '全部' },
    { id: 'active', label: '在售' },
    { id: 'inactive', label: '已下架' }
  ]

  const filteredItems = activeTab === 'all'
    ? items
    : items.filter(item => item.status === activeTab)

  const toggleItemStatus = (itemId) => {
    setItems(items.map(item =>
      item.id === itemId
        ? { ...item, status: item.status === 'active' ? 'inactive' : 'active' }
        : item
    ))
  }

  return (
    <div className="merchant-menu fade-in">
      <div className="menu-header">
        <h1>菜品管理</h1>
        <button className="add-btn">+ 添加菜品</button>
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

      <div className="menu-list">
        {filteredItems.map(item => (
          <div key={item.id} className="menu-item">
            <div className="item-main">
              <div className="item-info">
                <h3 className="item-name">{item.name}</h3>
                <span className="item-category">{item.category}</span>
              </div>
              <div className="item-price">¥{item.price}</div>
            </div>
            <div className="item-meta">
              <span className="item-sales">月售{item.sales}</span>
              <span className={`item-status ${item.status}`}>
                {item.status === 'active' ? '在售' : '已下架'}
              </span>
            </div>
            <div className="item-actions">
              <button className="action-btn edit">编辑</button>
              <button
                className={`action-btn ${item.status === 'active' ? 'off' : 'on'}`}
                onClick={() => toggleItemStatus(item.id)}
              >
                {item.status === 'active' ? '下架' : '上架'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .merchant-menu {
          min-height: 100vh;
          background: #F5F7FA;
          padding-bottom: 20px;
        }
        .menu-header {
          background: white;
          padding: 20px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .menu-header h1 {
          font-size: 20px;
          font-weight: 600;
          color: #333;
        }
        .add-btn {
          padding: 8px 20px;
          background: linear-gradient(135deg, #4CAF50, #388E3C);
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
          box-shadow: 0 4px 12px rgba(76, 175, 80, 0.4);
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
        .menu-list {
          padding: 12px 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .menu-item {
          background: white;
          border-radius: 12px;
          padding: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .item-main {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .item-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .item-name {
          font-size: 16px;
          font-weight: 600;
          color: #333;
        }
        .item-category {
          font-size: 12px;
          color: #999;
          background: #F5F7FA;
          padding: 2px 8px;
          border-radius: 4px;
          display: inline-block;
        }
        .item-price {
          font-size: 20px;
          font-weight: 600;
          color: #FF5722;
        }
        .item-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 12px;
          padding-bottom: 12px;
          border-bottom: 1px solid #F0F0F0;
        }
        .item-sales {
          font-size: 13px;
          color: #666;
        }
        .item-status {
          font-size: 13px;
          font-weight: 500;
        }
        .item-status.active {
          color: #4CAF50;
        }
        .item-status.inactive {
          color: #999;
        }
        .item-actions {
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
        .action-btn.edit {
          background: #E3F2FD;
          color: #1E88E5;
          border: 1px solid #BBDEFB;
        }
        .action-btn.off {
          background: #FFEBEE;
          color: #F44336;
          border: 1px solid #FFCDD2;
        }
        .action-btn.on {
          background: #E8F5E9;
          color: #4CAF50;
          border: 1px solid #C8E6C9;
        }
        .action-btn:hover {
          transform: translateY(-1px);
        }
      `}</style>
    </div>
  )
}