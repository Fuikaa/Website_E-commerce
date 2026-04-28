<script setup>
import ProductCard from './ProductCard.vue'
import { ref } from 'vue'

const selectedCategory = ref('all')

const products = ref([
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: 129.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 234,
    category: 'electronics'
  },
  {
    id: 2,
    name: 'Luxury Leather Wallet',
    price: 89.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1627123dd17550-5f41ffa0c964?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 156,
    category: 'accessories'
  },
  {
    id: 3,
    name: 'Smart Watch Pro',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 432,
    category: 'electronics'
  },
  {
    id: 4,
    name: 'Designer Sunglasses',
    price: 149.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 198,
    category: 'accessories'
  },
  {
    id: 5,
    name: 'Premium Coffee Maker',
    price: 199.99,
    originalPrice: 299.99,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 287,
    category: 'home'
  },
  {
    id: 6,
    name: 'Elegant Desk Lamp',
    price: 79.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1565636192335-14f595b814d1?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 145,
    category: 'home'
  },
  {
    id: 7,
    name: 'Noise-Canceling Earbuds',
    price: 159.99,
    originalPrice: 219.99,
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 521,
    category: 'electronics'
  },
  {
    id: 8,
    name: 'Luxury Pen Set',
    price: 69.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=400&h=400&fit=crop',
    rating: 5,
    reviews: 89,
    category: 'accessories'
  }
])

const categories = [
  { id: 'all', name: 'All Products' },
  { id: 'electronics', name: 'Electronics' },
  { id: 'accessories', name: 'Accessories' },
  { id: 'home', name: 'Home & Living' }
]

const filteredProducts = () => {
  if (selectedCategory.value === 'all') {
    return products.value
  }
  return products.value.filter(p => p.category === selectedCategory.value)
}
</script>

<template>
  <section class="products-section">
    <div class="section-container">
      <div class="section-header">
        <h2>Most Purchased Products this Month</h2>
        <p>More than 4000 products have been sold this month</p>
        <p class="subtitle-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam non nisi et elit.</p>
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
        <ProductCard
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
}

.section-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.section-header h2 {
  font-size: 2.2rem;
  margin-bottom: var(--spacing-md);
  color: white;
}

.section-header p {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

.subtitle-text {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.6);
  margin-top: var(--spacing-md);
}

.category-filters {
  display: flex;
  justify-content: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-2xl);
  flex-wrap: wrap;
}

.category-btn {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(184, 160, 212, 0.3);
  color: white;
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: all var(--transition-normal);
  font-size: 0.9rem;
}

.category-btn:hover {
  transform: translateY(-2px);
  border-color: rgba(184, 160, 212, 0.6);
  background: rgba(107, 91, 149, 0.15);
}

.category-btn.active {
  background: linear-gradient(135deg, #6b5b95 0%, #7a6ba5 100%);
  color: white;
  border-color: transparent;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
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
  .section-header h2 {
    font-size: 1.6rem;
  }

  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: var(--spacing-lg);
  }

  .category-filters {
    gap: var(--spacing-sm);
  }

  .category-btn {
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: 0.8rem;
  }
}
</style>
