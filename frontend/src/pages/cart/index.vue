<template>
  <view class="cart-container">
    <!-- Cart List -->
    <scroll-view scroll-y class="cart-list">
      <view
        v-for="item in cartItems"
        :key="item.id"
        class="cart-item"
      >
        <label class="checkbox" @click="toggleSelect(item)">
          <view class="check-circle" :class="{ checked: item.selected }"></view>
        </label>
        
        <image :src="item.image" mode="aspectFill" class="item-img" />
        
        <view class="item-info">
          <text class="item-name">{{ item.name }}</text>
          <view class="item-bottom">
            <text class="item-price">¥{{ item.price }}</text>
            <view class="quantity-control">
              <text class="btn minus" @click="updateQuantity(item, -1)">-</text>
              <text class="num">{{ item.quantity }}</text>
              <text class="btn plus" @click="updateQuantity(item, 1)">+</text>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- Footer -->
    <view class="cart-footer">
      <view class="select-all" @click="toggleSelectAll">
        <view class="check-circle" :class="{ checked: isAllSelected }"></view>
        <text>全选</text>
      </view>
      <view class="total-info">
        <text>合计:</text>
        <text class="total-price">¥{{ totalPrice.toFixed(2) }}</text>
      </view>
      <view class="checkout-btn" @click="checkout">
        去结算({{ totalCount }})
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  selected: boolean;
}

// Mock Cart Data
const cartItems = ref<CartItem[]>([
  { id: 101, name: '有机小番茄 500g', price: 9.9, image: 'https://placehold.co/200x200/FF6B6B/FFFFFF?text=Tomato', quantity: 1, selected: true },
  { id: 102, name: '进口车厘子 1kg', price: 59.9, image: 'https://placehold.co/200x200/C0392B/FFFFFF?text=Cherry', quantity: 2, selected: false },
]);

const isAllSelected = computed(() => {
  return cartItems.value.length > 0 && cartItems.value.every(item => item.selected);
});

const totalPrice = computed(() => {
  return cartItems.value
    .filter(item => item.selected)
    .reduce((sum, item) => sum + item.price * item.quantity, 0);
});

const totalCount = computed(() => {
  return cartItems.value
    .filter(item => item.selected)
    .reduce((sum, item) => sum + item.quantity, 0);
});

const toggleSelect = (item: CartItem) => {
  item.selected = !item.selected;
};

const toggleSelectAll = () => {
  const newState = !isAllSelected.value;
  cartItems.value.forEach(item => item.selected = newState);
};

const updateQuantity = (item: CartItem, delta: number) => {
  const newQty = item.quantity + delta;
  if (newQty > 0) {
    item.quantity = newQty;
  }
};

const checkout = () => {
  if (totalCount.value === 0) {
    uni.showToast({ title: 'Select items first', icon: 'none' });
    return;
  }
  uni.showToast({ title: 'Proceed to Checkout', icon: 'success' });
};
</script>

<style lang="scss">
.cart-container {
  padding-bottom: 50px;
  min-height: 100vh;
  background-color: #f8f8f8;
}

.cart-list {
  padding: 10px;
  
  .cart-item {
    display: flex;
    align-items: center;
    background-color: #fff;
    padding: 10px;
    margin-bottom: 10px;
    border-radius: 8px;
    
    .checkbox {
      margin-right: 10px;
      
      .check-circle {
        width: 20px;
        height: 20px;
        border: 2px solid #ccc;
        border-radius: 50%;
        
        &.checked {
          background-color: #27ba9b;
          border-color: #27ba9b;
        }
      }
    }
    
    .item-img {
      width: 80px;
      height: 80px;
      border-radius: 4px;
      margin-right: 10px;
    }
    
    .item-info {
      flex: 1;
      height: 80px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      
      .item-name {
        font-size: 14px;
        color: #333;
      }
      
      .item-bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .item-price {
          color: #ff4757;
          font-weight: bold;
        }
        
        .quantity-control {
          display: flex;
          align-items: center;
          border: 1px solid #eee;
          border-radius: 4px;
          
          .btn {
            width: 25px;
            height: 25px;
            text-align: center;
            line-height: 23px;
            background-color: #f8f8f8;
            color: #666;
          }
          
          .num {
            width: 30px;
            text-align: center;
            font-size: 12px;
            border-left: 1px solid #eee;
            border-right: 1px solid #eee;
          }
        }
      }
    }
  }
}

.cart-footer {
  position: fixed;
  bottom: 0; // Adjust for TabBar if needed, usually 50px/0px depending on config
  /* TabBar height is handled by UniApp automatically usually, but might cover. */
  /* For standard setup, bottom: 0 is fine, but content needs padding-bottom. */
  /* Actually standard tabBar overlays, so we need bottom: var(--window-bottom) */
  bottom: var(--window-bottom); 
  left: 0;
  right: 0;
  height: 50px;
  background-color: #fff;
  display: flex;
  align-items: center;
  padding: 0 10px;
  box-shadow: 0 -1px 4px rgba(0,0,0,0.05);
  font-size: 14px;
  
  .select-all {
    display: flex;
    align-items: center;
    margin-right: auto;
    
    .check-circle {
      width: 20px;
      height: 20px;
      border: 2px solid #ccc;
      border-radius: 50%;
      margin-right: 5px;
      
      &.checked {
        background-color: #27ba9b;
        border-color: #27ba9b;
      }
    }
  }
  
  .total-info {
    margin-right: 15px;
    
    .total-price {
      color: #ff4757;
      font-weight: bold;
      font-size: 16px;
      margin-left: 5px;
    }
  }
  
  .checkout-btn {
    background-color: #27ba9b;
    color: #fff;
    padding: 8px 20px;
    border-radius: 20px;
    font-size: 14px;
  }
}
</style>
