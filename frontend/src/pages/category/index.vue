<template>
  <view class="category-container">
    <!-- Sidebar -->
    <scroll-view scroll-y class="sidebar">
      <view
        v-for="cat in categories"
        :key="cat.id"
        class="sidebar-item"
        :class="{ active: currentCategoryId === cat.id }"
        @click="switchCategory(cat.id)"
      >
        <text>{{ cat.name }}</text>
      </view>
    </scroll-view>

    <!-- Main Content -->
    <scroll-view scroll-y class="main-content">
      <view class="cat-header">
        <text class="cat-title">{{ currentCategoryName }}</text>
      </view>
      <view class="product-list">
        <view
          v-for="product in products"
          :key="product.id"
          class="product-item"
        >
          <image :src="product.image" mode="aspectFill" class="prod-img" />
          <view class="prod-info">
            <text class="prod-name">{{ product.name }}</text>
            <view class="prod-bottom">
              <text class="prod-price">¥{{ product.price }}</text>
              <view class="add-btn" @click="addToCart(product)">+</view>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { 
  type Category, 
  type Product, 
  mockCategories, 
  mockProducts, 
  fetchMock 
} from '@/api/mock';

const categories = ref<Category[]>([]);
const currentCategoryId = ref<number>(1);
const products = ref<Product[]>([]);

const currentCategoryName = computed(() => {
  return categories.value.find(c => c.id === currentCategoryId.value)?.name || '';
});

const switchCategory = (id: number) => {
  currentCategoryId.value = id;
  // In a real app, we would fetch products by category ID
  // Here we just shuffle or keep the mock products for demo
  fetchProducts(id);
};

const fetchProducts = async (catId: number) => {
  // Simulate fetch
  const allProducts = await fetchMock(mockProducts, 200);
  products.value = allProducts; 
};

const addToCart = (product: Product) => {
  uni.showToast({ title: 'Added to cart', icon: 'none' });
};

onMounted(async () => {
  categories.value = await fetchMock(mockCategories);
  if (categories.value.length > 0) {
    switchCategory(categories.value[0].id);
  }
});
</script>

<style lang="scss">
.category-container {
  display: flex;
  height: 100vh;
  
  .sidebar {
    width: 90px;
    background-color: #f6f6f6;
    height: 100%;
    
    .sidebar-item {
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      color: #333;
      
      &.active {
        background-color: #fff;
        color: #27ba9b;
        font-weight: bold;
        position: relative;
        
        &::before {
          content: '';
          position: absolute;
          left: 0;
          top: 15px;
          bottom: 15px;
          width: 4px;
          background-color: #27ba9b;
        }
      }
    }
  }
  
  .main-content {
    flex: 1;
    background-color: #fff;
    height: 100%;
    
    .cat-header {
      padding: 15px;
      border-bottom: 1px solid #eee;
      
      .cat-title {
        font-size: 14px;
        font-weight: bold;
      }
    }
    
    .product-list {
      padding: 15px;
      
      .product-item {
        display: flex;
        margin-bottom: 20px;
        
        .prod-img {
          width: 80px;
          height: 80px;
          border-radius: 4px;
          margin-right: 10px;
        }
        
        .prod-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          
          .prod-name {
            font-size: 14px;
            color: #333;
          }
          
          .prod-bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;
            
            .prod-price {
              color: #ff4757;
              font-weight: bold;
            }
            
            .add-btn {
              width: 24px;
              height: 24px;
              background-color: #27ba9b;
              color: #fff;
              border-radius: 50%;
              text-align: center;
              line-height: 22px;
            }
          }
        }
      }
    }
  }
}
</style>
