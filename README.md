# 园区点餐APP (Zola Park Menu)

一款面向办公园区的轻量化点餐应用，支持员工快速点餐、商户接单管理、管理方数据监控。

## 功能特性

### 用户端（员工）
- 快速登录（手机号/工号）
- 浏览附近商家，按距离/销量/品类筛选
- 菜品规格选择、购物车管理
- 企业餐补抵扣、多种支付方式
- 订单追踪、评价、发票管理

### 商户端
- 实时接单提醒、接单/拒单操作
- 菜品管理（上架/下架、价格调整）
- 销量统计、对账明细
- 提现申请、结算记录

### 管理端
- 数据大屏（消费总额、热门商户/菜品）
- 商户入驻审核、资质管理
- 全局订单管理、异常处理
- 系统设置（配送范围、支付方式、通知模板）

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **路由**: React Router DOM
- **样式**: CSS-in-JS

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 项目结构

```
src/
├── components/     # 公共组件
├── user/          # 用户端
│   ├── UserApp.jsx
│   ├── Login.jsx
│   ├── UserHome.jsx
│   ├── MerchantDetail.jsx
│   ├── Cart.jsx
│   ├── Orders.jsx
│   └── Profile.jsx
├── merchant/      # 商户端
│   ├── MerchantApp.jsx
│   ├── MerchantOrders.jsx
│   ├── MerchantMenu.jsx
│   ├── MerchantStats.jsx
│   └── MerchantProfile.jsx
├── admin/         # 管理端
│   ├── AdminApp.jsx
│   ├── AdminDashboard.jsx
│   ├── AdminMerchants.jsx
│   ├── AdminOrders.jsx
│   └── AdminSettings.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## 设计理念

- **极简操作**: 适配员工午休短时间点餐场景
- **高效配送**: 园区内配送时效≤15分钟
- **数据可视化**: 管理方可实时查看运营数据
- **多端支持**: 用户端/商户端/管理端统一管理

## License

MIT