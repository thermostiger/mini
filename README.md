# Mini - 生鲜/买菜电商小程序 (V1.0)

## 1. 项目概述

本作为“生鲜/买菜”类目的电商小程序，旨在提供便捷的生鲜购买服务。

### 核心技术栈
- **后端**: Node.js (NestJS, TypeScript)
- **前端**: 微信小程序 (Uni-App + Vue3)
- **数据库**: MySQL

## 2. 架构与角色

- **小程序端 (Uni-App)**: 用户交互界面。基于 Vue3 + TypeScript，使用 Vuex/Pinia 状态管理。
- **管理后台 (Admin)**: 独立后台 (Vue3 + Element Plus/AntDV)，用于商家管理。
- **后端 API (NestJS)**: RESTful API，JWT 身份验证。
- **数据库 (MySQL)**: 核心存储，强制使用 ORM (TypeORM/Sequelize)。

## 3. 功能需求

### 3.1 底部导航
1. **首页**: 轮播图、快捷分类、推荐商品 (火锅系列/限时特惠)、VIP入口。
2. **分类**: 一级分类侧边栏 + 右侧商品列表。
3. **购物车**: 增减数量、选中/全选、实时合计、结算。
4. **个人中心**: 用户信息、订单快捷入口 (待付款/待发货/等)、其他功能。

### 3.2  핵심业务流程
1. **浏览**: 首页推荐 -> 分类查找 -> 商品详情。
2. **下单**: 购物车结算 -> 订单确认 -> 支付 (模拟微信支付)。
3. **订单**: 订单状态流转 (待支付 -> 待发货 -> 待收货 -> 已完成)。

## 4. API 设计 (NestJS)

- **Auth**: `/auth/wx-login` (微信登录)
- **User**: `/user/profile`, `/user/addresses`
- **Products**: `/products`, `/categories/list`, `/products/recommend`
- **Cart**: `/cart/add`, `/cart/update`, `/cart/list`
- **Orders**: `/orders/checkout`, `/orders/pay`, `/orders/notify`, `/orders`

## 5. 数据库设计 (MySQL)

- `users` (id, open_id, balance, is_vip, ...)
- `addresses` (id, user_id, ...)
- `categories` (id, name, parent_id)
- `products` (id, name, category_id, main_image)
- `product_skus` (id, product_id, sku_name, price, stock)
- `cart_items` (id, user_id, sku_id, quantity)
- `orders` (id, user_id, total_amount, status)
- `order_items` (id, order_id, sku_id, price_snapshot)
