import { useState } from 'react'

export function AdminSettings() {
  const [settings, setSettings] = useState({
    deliveryRadius: 2,
    deliveryFee: 3,
    freeDeliveryThreshold: 30,
    platformFeeRate: 5,
    allowMealSubsidy: true,
    mealSubsidyAmount: 30,
    enableNotifications: true,
    autoAcceptOrders: false
  })

  const settingSections = [
    {
      title: '配送设置',
      items: [
        { key: 'deliveryRadius', label: '配送范围', type: 'number', unit: '公里' },
        { key: 'deliveryFee', label: '配送费', type: 'number', unit: '元' },
        { key: 'freeDeliveryThreshold', label: '免配送费门槛', type: 'number', unit: '元' }
      ]
    },
    {
      title: '费率设置',
      items: [
        { key: 'platformFeeRate', label: '平台抽成比例', type: 'number', unit: '%' }
      ]
    },
    {
      title: '餐补设置',
      items: [
        { key: 'allowMealSubsidy', label: '启用企业餐补', type: 'switch' },
        { key: 'mealSubsidyAmount', label: '餐补金额', type: 'number', unit: '元' }
      ]
    },
    {
      title: '系统设置',
      items: [
        { key: 'enableNotifications', label: '启用通知推送', type: 'switch' },
        { key: 'autoAcceptOrders', label: '自动接单', type: 'switch' }
      ]
    }
  ]

  const handleSettingChange = (key, value) => {
    setSettings({ ...settings, [key]: value })
  }

  const handleSave = () => {
    alert('设置已保存！')
  }

  return (
    <div className="admin-settings fade-in">
      <div className="settings-header">
        <h1>系统设置</h1>
        <button className="save-btn" onClick={handleSave}>保存</button>
      </div>

      {settingSections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="settings-section">
          <h2 className="section-title">{section.title}</h2>
          <div className="settings-list">
            {section.items.map((item, itemIndex) => (
              <div key={itemIndex} className="setting-item">
                <span className="setting-label">{item.label}</span>
                {item.type === 'switch' ? (
                  <div
                    className={`switch ${settings[item.key] ? 'active' : ''}`}
                    onClick={() => handleSettingChange(item.key, !settings[item.key])}
                  >
                    <div className="switch-thumb" />
                  </div>
                ) : (
                  <div className="setting-input">
                    <input
                      type="number"
                      value={settings[item.key]}
                      onChange={(e) => handleSettingChange(item.key, parseFloat(e.target.value))}
                    />
                    {item.unit && <span className="input-unit">{item.unit}</span>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="settings-section">
        <h2 className="section-title">支付方式</h2>
        <div className="settings-list">
          <div className="setting-item">
            <span className="setting-label">微信支付</span>
            <div className="switch active">
              <div className="switch-thumb" />
            </div>
          </div>
          <div className="setting-item">
            <span className="setting-label">支付宝</span>
            <div className="switch active">
              <div className="switch-thumb" />
            </div>
          </div>
          <div className="setting-item">
            <span className="setting-label">园区一卡通</span>
            <div className="switch active">
              <div className="switch-thumb" />
            </div>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h2 className="section-title">通知模板</h2>
        <div className="settings-list">
          <div className="setting-item">
            <span className="setting-label">新订单通知</span>
            <span className="setting-arrow">›</span>
          </div>
          <div className="setting-item">
            <span className="setting-label">订单完成通知</span>
            <span className="setting-arrow">›</span>
          </div>
          <div className="setting-item">
            <span className="setting-label">退款通知</span>
            <span className="setting-arrow">›</span>
          </div>
        </div>
      </div>

      <style>{`
        .admin-settings {
          min-height: 100vh;
          background: #F5F7FA;
          padding-bottom: 20px;
        }
        .settings-header {
          background: white;
          padding: 20px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }
        .settings-header h1 {
          font-size: 20px;
          font-weight: 600;
          color: #333;
        }
        .save-btn {
          padding: 8px 24px;
          background: linear-gradient(135deg, #1E88E5, #1565C0);
          color: white;
          border: none;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .save-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(30, 136, 229, 0.4);
        }
        .settings-section {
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
        .settings-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .setting-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .setting-label {
          font-size: 14px;
          color: #333;
        }
        .setting-input {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .setting-input input {
          width: 80px;
          padding: 8px 12px;
          border: 1px solid #E0E0E0;
          border-radius: 8px;
          font-size: 14px;
          text-align: right;
          outline: none;
        }
        .setting-input input:focus {
          border-color: #1E88E5;
        }
        .input-unit {
          font-size: 14px;
          color: #999;
        }
        .switch {
          width: 48px;
          height: 28px;
          background: #E0E0E0;
          border-radius: 14px;
          position: relative;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .switch.active {
          background: #1E88E5;
        }
        .switch-thumb {
          position: absolute;
          top: 2px;
          left: 2px;
          width: 24px;
          height: 24px;
          background: white;
          border-radius: 50%;
          transition: transform 0.2s ease;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        .switch.active .switch-thumb {
          transform: translateX(20px);
        }
        .setting-arrow {
          font-size: 20px;
          color: #CCC;
          cursor: pointer;
        }
      `}</style>
    </div>
  )
}