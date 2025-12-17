<template>
  <view class="user-container">
    <!-- User Card -->
    <view class="user-header">
      <view class="user-info">
        <image class="avatar" src="https://placehold.co/100x100/27ba9b/FFFFFF?text=User" mode="aspectFill" />
        <view class="info-text">
          <text class="nickname">微信用户</text>
          <text class="vip-tag">开通VIP会员 ></text>
        </view>
      </view>
      <view class="stats-row">
        <view class="stat-item">
          <text class="num">0.00</text>
          <text class="label">余额</text>
        </view>
        <view class="stat-item">
          <text class="num">0</text>
          <text class="label">优惠券</text>
        </view>
        <view class="stat-item">
          <text class="num">0</text>
          <text class="label">积分</text>
        </view>
      </view>
    </view>

    <!-- Orders -->
    <view class="section-card">
      <view class="card-header">
        <text class="title">我的订单</text>
        <text class="more">全部订单 ></text>
      </view>
      <view class="order-grid">
        <view class="grid-item">
          <text class="icon">💳</text>
          <text class="label">待付款</text>
        </view>
        <view class="grid-item">
          <text class="icon">📦</text>
          <text class="label">待发货</text>
        </view>
        <view class="grid-item">
          <text class="icon">🚚</text>
          <text class="label">待收货</text>
        </view>
        <view class="grid-item">
          <text class="icon">💬</text>
          <text class="label">待评价</text>
        </view>
        <view class="grid-item">
          <text class="icon">🔄</text>
          <text class="label">退款/售后</text>
        </view>
      </view>
    </view>

    <!-- Menu -->
    <view class="section-card menu-list">
      <view class="menu-item">
        <text class="item-title">📍 收货地址</text>
        <text class="arrow">></text>
      </view>
      <view class="menu-item">
        <text class="item-title">📞 联系客服</text>
        <text class="arrow">></text>
      </view>
      <view class="menu-item">
        <text class="item-title">⚙️ 设置</text>
        <text class="arrow">></text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
// Logic here
</script>

<style lang="scss">
.user-container {
  min-height: 100vh;
  background-color: #f8f8f8;
  padding-bottom: 20px;
}

.user-header {
  background-color: #fff;
  padding: 20px;
  margin-bottom: 10px;
  
  .user-info {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
    
    .avatar {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      margin-right: 15px;
      background-color: #eee;
    }
    
    .info-text {
      display: flex;
      flex-direction: column;
      
      .nickname {
        font-size: 18px;
        font-weight: bold;
        color: #333;
        margin-bottom: 5px;
      }
      
      .vip-tag {
        font-size: 12px;
        color: #d4b178;
        background-color: #333;
        padding: 2px 8px;
        border-radius: 10px;
        display: inline-block;
      }
    }
  }
  
  .stats-row {
    display: flex;
    justify-content: space-around;
    
    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .num {
        font-size: 16px;
        font-weight: bold;
        color: #333;
      }
      
      .label {
        font-size: 12px;
        color: #999;
      }
    }
  }
}

.section-card {
  background-color: #fff;
  margin: 10px;
  border-radius: 8px;
  padding: 15px;
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
    
    .title {
      font-size: 16px;
      font-weight: bold;
    }
    
    .more {
      font-size: 12px;
      color: #999;
    }
  }
  
  .order-grid {
    display: flex;
    justify-content: space-between;
    
    .grid-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .icon {
        font-size: 24px;
        margin-bottom: 5px;
      }
      
      .label {
        font-size: 12px;
        color: #666;
      }
    }
  }
}

.menu-list {
  padding: 0 15px;
  
  .menu-item {
    height: 50px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #f8f8f8;
    
    &:last-child {
      border-bottom: none;
    }
    
    .item-title {
      font-size: 14px;
      color: #333;
    }
    
    .arrow {
      color: #ccc;
    }
  }
}
</style>
