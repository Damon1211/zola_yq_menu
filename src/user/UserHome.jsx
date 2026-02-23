import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

const categories = [
  { id: 1, name: '快餐', icon: '🍔' },
  { id: 2, name: '咖啡', icon: '☕' },
  { id: 3, name: '水果', icon: '🍎' },
  { id: 4, name: '便利店', icon: '🏪' },
  { id: 5, name: '面食', icon: '🍜' },
  { id: 6, name: '饮品', icon: '🥤' }
]

const merchants = [
  {
    id: 1,
    name: '麦当劳',
    rating: 4.8,
    deliveryTime: '10分钟',
    minOrder: 20,
    sales: 1234,
    tags: ['满30减5', '新客立减'],
    category: '快餐'
  },
  {
    id: 2,
    name: '星巴克',
    rating: 4.9,
    deliveryTime: '12分钟',
    minOrder: 35,
    sales: 856,
    tags: ['第二杯半价'],
    category: '咖啡'
  },
  {
    id: 3,
    name: '喜茶',
    rating: 4.7,
    deliveryTime: '15分钟',
    minOrder: 25,
    sales: 678,
    tags: ['满40减8'],
    category: '饮品'
  },
  {
    id: 4,
    name: '7-Eleven',
    rating: 4.5,
    deliveryTime: '8分钟',
    minOrder: 15,
    sales: 2345,
    tags: ['会员95折'],
    category: '便利店'
  }
]

export function UserHome({ onAddToCart }) {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState(null)

  const filteredMerchants = activeCategory
    ? merchants.filter(m => m.category === categories.find(c => c.id === activeCategory)?.name)
    : merchants

  return (
    <div className="user-home fade-in">
      <div className="home-header">
        <div className="location">
          <span className="location-icon">📍</span>
          <span className="location-text">科技园区A栋</span>
          <span className="location-arrow">▼</span>
        </div>
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="搜索商家、菜品" />
        </div>
      </div>

      <div className="categories">
        {categories.map(cat => (
          <div
            key={cat.id}
            className={`category-item ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
          >
            <span className="category-icon">{cat.icon}</span>
            <span className="category-name">{cat.name}</span>
          </div>
        ))}
      </div>

      <div className="merchant-list">
        <h2 className="section-title">附近商家</h2>
        {filteredMerchants.map(merchant => (
          <div
            key={merchant.id}
            className="merchant-card"
            onClick={() => navigate(`/user/merchant/${merchant.id}`)}
          >
            <div className="merchant-info">
              <div className="merchant-header">
                <h3 className="merchant-name">{merchant.name}</h3>
                <div className="merchant-rating">
                  <span className="rating-star">⭐</span>
                  <span className="rating-value">{merchant.rating}</span>
                </div>
              </div>
              <div className="merchant-meta">
                <span className="delivery-time">⏱️ {merchant.deliveryTime}</span>
                <span className="min-order">起送¥{merchant.minOrder}</span>
                <span className="sales">月售{merchant.sales}</span>
              </div>
              <div className="merchant-tags">
                {merchant.tags.map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .user-home {
          padding-bottom: 20px;
        }
        .home-header {
          background: linear-gradient(135deg, #1E88E5 0%, #1565C0 100%);
          padding: 20px 16px 30px;
          border-radius: 0 0 20px 20px;
        }
        .location {
          display: flex;
          align-items: center;
          color: white;
          margin-bottom: 16px;
          font-size: 14px;
        }
        .location-icon {
          margin-right: 6px;
        }
        .location-text {
          flex: 1;
        }
        .location-arrow {
          font-size: 10px;
          margin-left: 4px;
        }
        .search-bar {
          background: white;
          border-radius: 24px;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .search-icon {
          margin-right: 10px;
          color: #999;
        }
        .search-bar input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 14px;
          background: transparent;
        }
        .categories {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          padding: 24px 16px;
        }
        .category-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px 8px;
          background: white;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .category-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        .category-item.active {
          background: #E3F2FD;
          border: 2px solid #1E88E5;
        }
        .category-icon {
          font-size: 28px;
          margin-bottom: 8px;
        }
        .category-name {
          font-size: 12px;
          color: #333;
        }
        .merchant-list {
          padding: 0 16px;
        }
        .section-title {
          font-size: 18px;
          font-weight: 600;
          color: #333;
          margin-bottom: 16px;
        }
        .merchant-card {
          background: white;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .merchant-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        }
        .merchant-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .merchant-name {
          font-size: 18px;
          font-weight: 600;
          color: #333;
        }
        .merchant-rating {
          display: flex;
          align-items: center;
          color: #FF9800;
        }
        .rating-star {
          margin-right: 4px;
        }
        .rating-value {
          font-weight: 600;
        }
        .merchant-meta {
          display: flex;
          gap: 16px;
          font-size: 12px;
          color: #666;
          margin-bottom: 12px;
        }
        .merchant-tags {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .tag {
          padding: 4px 10px;
          background: #FFF3E0;
          color: #FF9800;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 500;
        }
      `}</style>
    </div>
  )
}