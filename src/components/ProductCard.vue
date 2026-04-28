<script setup>
import { ref } from 'vue'

defineProps({
  id: Number,
  name: String,
  price: Number,
  originalPrice: Number,
  image: String,
  rating: Number,
  reviews: Number
})

const isHovered = ref(false)
const isFavorite = ref(false)

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
}

const addToCart = () => {
  alert(`Added "${this.$props.name}" to cart!`)
}
</script>

<template>
  <div 
    class="product-card"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <div class="product-image-wrapper">
      <img :src="image" :alt="name" class="product-image">
      
      <button 
        class="favorite-btn"
        @click="toggleFavorite"
        :class="{ active: isFavorite }"
      >
        ♡
      </button>

      <div v-if="originalPrice > price" class="discount-badge">
        -{{ Math.round(((originalPrice - price) / originalPrice) * 100) }}%
      </div>

      <div class="product-overlay" v-if="isHovered">
        <button class="quick-view-btn">Quick View</button>
      </div>
    </div>

    <div class="product-info">
      <h3 class="product-name">{{ name }}</h3>
      
      <div class="rating">
        <span class="stars">★★★★★</span>
        <span class="review-count">({{ reviews }})</span>
      </div>

      <div class="price-section">
        <span class="current-price">${{ price.toFixed(2) }}</span>
        <span v-if="originalPrice > price" class="original-price">${{ originalPrice.toFixed(2) }}</span>
      </div>

      <button class="add-to-cart-btn" @click="addToCart">
        Add to Cart
      </button>
    </div>
  </div>
</template>

<style scoped>
.product-card {
  background: rgba(76, 34, 130, 0.3);
  border: 1px solid rgba(184, 160, 212, 0.2);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all var(--transition-normal);
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-8px);
  border-color: rgba(184, 160, 212, 0.5);
  background: rgba(76, 34, 130, 0.4);
  box-shadow: 0 12px 40px rgba(74, 29, 127, 0.3);
}

.product-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: linear-gradient(135deg, #2a1a45 0%, #3d2d5c 100%);
  overflow: hidden;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-normal);
}

.product-card:hover .product-image {
  transform: scale(1.1);
}

.favorite-btn {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
  background: white;
  border: 2px solid white;
  color: var(--primary-main);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.2rem;
  transition: all var(--transition-normal);
  z-index: 20;
}

.favorite-btn:hover {
  transform: scale(1.1);
  background: var(--primary-light);
  color: white;
  border-color: var(--primary-light);
}

.favorite-btn.active {
  background: var(--primary-light);
  color: white;
  border-color: var(--primary-light);
}

.discount-badge {
  position: absolute;
  top: var(--spacing-md);
  left: var(--spacing-md);
  background: #ff6b6b;
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-md);
  font-weight: 700;
  font-size: 0.85rem;
}

.product-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(42, 26, 69, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn var(--transition-normal);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.quick-view-btn {
  background: white;
  color: var(--primary-main);
  border: none;
  padding: var(--spacing-md) var(--spacing-xl);
  border-radius: var(--radius-md);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-normal);
}

.quick-view-btn:hover {
  transform: scale(1.05);
  box-shadow: var(--shadow-lg);
}

.product-info {
  padding: var(--spacing-lg);
}

.product-name {
  font-size: 0.95rem;
  margin-bottom: var(--spacing-sm);
  color: white;
  height: 2.2em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.rating {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
  font-size: 0.85rem;
}

.stars {
  color: #ffc107;
  letter-spacing: 2px;
}

.review-count {
  color: rgba(255, 255, 255, 0.6);
}

.price-section {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.current-price {
  font-size: 1.2rem;
  font-weight: 700;
  color: white;
}

.original-price {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.5);
  text-decoration: line-through;
}

.add-to-cart-btn {
  width: 100%;
  background: linear-gradient(135deg, #6b5b95 0%, #7a6ba5 100%);
  color: white;
  border: none;
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-normal);
  font-size: 0.9rem;
}

.add-to-cart-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(107, 91, 149, 0.4);
}

.add-to-cart-btn:active {
  transform: translateY(0);
}
</style>
