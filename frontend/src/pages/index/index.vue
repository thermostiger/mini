<template>
  <view class="home-container">
    <!-- Search Bar -->
    <view class="search-bar">
      <view class="search-input">
        <text class="placeholder">🔍 搜索新鲜好物</text>
      </view>
    </view>

    <!-- Banner Swiper -->
    <swiper
      class="banner-swiper"
      circular
      autoplay
      indicator-dots
      indicator-active-color="#27ba9b"
    >
      <swiper-item v-for="banner in banners" :key="banner.id">
        <image :src="banner.imageUrl" mode="aspectFill" class="banner-image" />
      </swiper-item>
    </swiper>

    <!-- Quick Nav -->
    <view class="quick-nav">
      <view
        v-for="item in quickNavItems"
        :key="item.id"
        class="nav-item"
        @click="goToCategory(item.id)"
      >
        <text class="nav-icon">{{ item.icon }}</text>
        <text class="nav-text">{{ item.name }}</text>
      </view>
    </view>

    <!-- Hot Zone -->
    <view class="section-header">
      <text class="section-title">🔥 热门推荐</text>
    </view>
    <view class="product-grid">
      <view
        v-for="product in products"
        :key="product.id"
        class="product-card"
        @click="addToCart(product)"
      >
        <image :src="product.image" mode="aspectFill" class="product-image" />
        <view class="product-info">
          <text class="product-name">{{ product.name }}</text>
          <view class="product-tags" v-if="product.tags">
            <text
              v-for="tag in product.tags"
              :key="tag"
              class="tag"
            >{{ tag }}</text>
          </view>
          <view class="product-bottom">
            <text class="product-price">¥{{ product.price }}</text>
            <view class="add-btn">+</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { 
  type Banner, 
  type Category, 
  type Product,
  mockBanners, 
  mockCategories, 
  mockProducts, 
  fetchMock 
} from '@/api/mock';

const banners = ref<Banner[]>([]);
const quickNavItems = ref<Category[]>([]);
const products = ref<Product[]>([]);

const goToCategory = (id: number) => {
  uni.switchTab({ url: '/pages/category/index' });
};

const addToCart = (product: Product) => {
  uni.showToast({ title: `Joined cart: ${product.name}`, icon: 'none' });
};

onMounted(async () => {
  banners.value = await fetchMock(mockBanners);
  quickNavItems.value = await fetchMock(mockCategories.slice(0, 15)); // Top 10
  products.value = await fetchMock(mockProducts);
});
</script>

<style lang="scss">
.home-container {
  padding-bottom: 20px;
  background-color: #f8f8f8;
  min-height: 100vh;
}

.search-bar {
  padding: 10px 15px;
  background-color: #fff;
  position: sticky;
  top: 0;
  z-index: 100;
  
  .search-input {
    background-color: #f5f5f5;
    height: 36px;
    border-radius: 18px;
    display: flex;
    align-items: center;
    padding: 0 15px;
    
    .placeholder {
      font-size: 14px;
      color: #999;
    }
  }
}

.banner-swiper {
  height: 150px;
  background-color: #fff;
  
  .banner-image {
    width: 100%;
    height: 100%;
  }
}

.quick-nav {
  display: flex;
  flex-wrap: wrap;
  background-color: #fff;
  padding: 15px 0;
  margin-bottom: 10px;
  
  .nav-item {
    width: 20%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 15px;
    
    .nav-icon {
      font-size: 28px;
      margin-bottom: 5px;
    }
    
    .nav-text {
      font-size: 12px;
      color: #333;
    }
  }
}

.section-header {
  padding: 15px;
  
  .section-title {
    font-size: 18px;
    font-weight: bold;
    color: #333;
  }
}

.product-grid {
  display: flex;
  flex-wrap: wrap;
  padding: 0 10px;
  justify-content: space-between;
  
  .product-card {
    width: 48%;
    background-color: #fff;
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 10px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    
    .product-image {
      width: 100%;
      height: 150px;
    }
    
    .product-info {
      padding: 10px;
      
      .product-name {
        font-size: 14px;
        color: #333;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        margin-bottom: 5px;
      }
      
      .product-tags {
        display: flex;
        gap: 5px;
        margin-bottom: 5px;
        
        .tag {
          font-size: 10px;
          color: #ff6b6b;
          border: 1px solid #ff6b6b;
          padding: 1px 4px;
          border-radius: 4px;
        }
      }
      
      .product-bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .product-price {
          font-size: 16px;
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
          font-size: 18px;
        }
      }
    }
  }
}
</style>
