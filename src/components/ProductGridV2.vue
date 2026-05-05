<script setup>
import ProductCardV2 from './ProductCardV2.vue'
import { ref } from 'vue'

const selectedCategory = ref('All')

const products = ref([
  {
    id: 1,
    name: 'Pro Gaming Mouse RGB',
    price: 79.99,
    originalPrice: 159.99,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 523,
    category: 'gaming',
    badge: 'sale'
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    price: 89.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 412,
    category: 'audio',
    badge: 'sale'
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    price: 129.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1587829191301-7f02c1c65b7d?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 634,
    category: 'gaming',
    badge: 'hot'
  },
  {
    id: 4,
    name: 'UltraWide Gaming Monitor',
    price: 299.99,
    originalPrice: 499.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 298,
    category: 'display',
    badge: 'sale'
  },
  {
    id: 5,
    name: 'USB-C Cable Premium',
    price: 19.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 187,
    category: 'cables',
    badge: 'new'
  },
  {
    id: 6,
    name: 'RGB Mousepad XXL',
    price: 49.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 421,
    category: 'accessories',
    badge: 'sale'
  },
  {
    id: 7,
    name: 'Gaming Headset Pro',
    price: 159.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 856,
    category: 'audio',
    badge: 'hot'
  },
  {
    id: 8,
    name: 'Portable Speaker Xtreme',
    price: 69.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 234,
    category: 'audio',
    badge: null
  }
])

const categories = [
  { id: 'All', name: 'All Products' },
  { id: 'gaming', name: 'Gaming' },
  { id: 'audio', name: 'Audio' },
  { id: 'display', name: 'Displays' },
  { id: 'cables', name: 'Cables' },
  { id: 'accessories', name: 'Accessories' }
]

const filteredProducts = () => {
  if (selectedCategory.value === 'All') {
    return products.value
  }
  return products.value.filter(p => p.category === selectedCategory.value)
}
</script>

<template>
  <section class="products-section">
    <div class="section-container">
      <div class="section-header">
        <h2>Most Purchased Products</h2>
        <p>Over 5000 products sold this month</p>
        <p class="subtitle-text">Trending items loved by our gaming community</p>
      </div>

      <div class="category-filters">
        <button
          v-for="category in categories"
          :key="category.id"
          class="category-btn"
          :class="{ active: selectedCategory === category.id }"
          @click="selectedCategory = category.id"
        >
          {{ category.name }}
        </button>
      </div>

      <div class="products-grid">
        <ProductCardV2
          v-for="product in filteredProducts()"
          :key="product.id"
          v-bind="product"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.products-section {
  padding: var(--spacing-2xl) 0;
  background: linear-gradient(135deg, #1a0d2e 0%, #2a1a45 100%);
  position: relative;
  overflow: hidden;
}

.products-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 50%, rgba(0, 212, 255, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 80% 50%, rgba(107, 91, 149, 0.05) 0%, transparent 50%);
  pointer-events: none;
}

.section-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
  position: relative;
  z-index: 1;
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.section-header h2 {
  font-size: 2.4rem;
  margin-bottom: var(--spacing-md);
  color: white;
  font-weight: 900;
  letter-spacing: -0.5px;
}

.section-header p {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

.subtitle-text {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.65);
  margin-top: var(--spacing-md);
  font-weight: 300;
}

.category-filters {
  display: flex;
  justify-content: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-2xl);
  flex-wrap: wrap;
}

.category-btn {
  background: rgba(255, 255, 255, 0.07);
  border: 1.5px solid rgba(0, 212, 255, 0.2);
  color: white;
  padding: 9px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all var(--transition-normal);
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  backdrop-filter: blur(10px);
}

.category-btn:hover {
  transform: translateY(-2px);
  border-color: rgba(0, 212, 255, 0.4);
  background: rgba(0, 212, 255, 0.12);
  box-shadow: 0 6px 16px rgba(0, 212, 255, 0.15);
}

.category-btn.active {
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
  color: #1a0d2e;
  border-color: transparent;
  font-weight: 700;
  box-shadow: 0 8px 24px rgba(0, 212, 255, 0.35);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--spacing-xl);
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (max-width: 768px) {
  .products-section {
    padding: var(--spacing-xl) 0;
  }

  .section-header h2 {
    font-size: 1.8rem;
  }

  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: var(--spacing-lg);
  }

  .category-filters {
    gap: var(--spacing-sm);
  }

  .category-btn {
    padding: 8px 16px;
    font-size: 0.8rem;
  }
}
</style>
