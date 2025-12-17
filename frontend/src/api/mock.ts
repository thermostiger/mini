// src/api/mock.ts

export interface Banner {
  id: number;
  imageUrl: string;
  linkUrl: string;
}

export interface Category {
  id: number;
  name: string;
  icon?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  tags?: string[];
}

export const mockBanners: Banner[] = [
  { id: 1, imageUrl: 'https://placehold.co/750x350/FF6B6B/FFFFFF?text=Fresh+Sale', linkUrl: '' },
  { id: 2, imageUrl: 'https://placehold.co/750x350/4ECDC4/FFFFFF?text=New+Arrivals', linkUrl: '' },
  { id: 3, imageUrl: 'https://placehold.co/750x350/FFE66D/333333?text=Member+Day', linkUrl: '' },
];

export const mockCategories: Category[] = [
  { id: 1, name: '新鲜蔬菜', icon: '🥬' },
  { id: 2, name: '时令水果', icon: '🍎' },
  { id: 3, name: '肉禽蛋品', icon: '🥩' },
  { id: 4, name: '海鲜水产', icon: '🦐' },
  { id: 5, name: '即食冷藏', icon: '🧀' },
  { id: 6, name: "粮油调味", icon: "🍚" },
  { id: 7, name: "粮油调味", icon: "🍚" },
  { id: 8, name: "酒水饮料", icon: "🍺" },
  { id: 9, name: "粮油调味", icon: "🍚" },
  { id: 10, name: "粮油调味", icon: "🍚" },
  { id: 11, name: "粮油调味", icon: "🍚" },
  { id: 12, name: "酒水饮料", icon: "🍺" },
  { id: 13, name: "粮油调味", icon: "🍚" },
  { id: 14, name: "粮油调味", icon: "🍚" },
  { id: 15, name: "网红零食", icon: "🍟" }
];

export const mockProducts: Product[] = [
  { id: 101, name: '有机小番茄 500g', price: 9.9, originalPrice: 12.9, image: 'https://placehold.co/200x200/FF6B6B/FFFFFF?text=Tomato', tags: ['特价'] },
  { id: 102, name: '进口车厘子 1kg', price: 59.9, originalPrice: 89.9, image: 'https://placehold.co/200x200/C0392B/FFFFFF?text=Cherry', tags: ['爆款'] },
  { id: 103, name: '新鲜土猪肉 500g', price: 25.0, image: 'https://placehold.co/200x200/E74C3C/FFFFFF?text=Pork' },
  { id: 104, name: '深海三文鱼刺身', price: 45.0, image: 'https://placehold.co/200x200/F39C12/FFFFFF?text=Salmon', tags: ['秒杀'] },
];

// Helper to simulate API delay
export const fetchMock = <T>(data: T, delay = 500): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, delay);
  });
};
