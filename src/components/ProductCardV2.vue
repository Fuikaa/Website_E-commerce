<script setup>
import { ref } from 'vue'
import { addToCart } from '../stores/cart.js'

defineProps({
  id: Number,
  name: String,
  price: Number,
  originalPrice: Number,
  image: String,
  rating: Number,
  reviews: Number,
  badge: String
})

const isHovered = ref(false)
const isFavorite = ref(false)
const showAddedNotification = ref(false)

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
}

const handleAddToCart = () => {
  const product = {
    id: this.$props.id,
    name: this.$props.name,
    price: this.$props.price,
    image: this.$props.image
  }
  addToCart(product)
  showAddedNotification.value = true
  setTimeout(() => {
    showAddedNotification.value = false
  }, 2000)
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

      <div v-if="badge" class="badge" :class="badge">
        {{ badge === 'sale' ? '-' + Math.round(((originalPrice - price) / originalPrice) * 100) + '%' : badge }}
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

      <button class="add-to-cart-btn" @click="handleAddToCart">
        Add to Cart
      </button>

      <transition name="fade">
        <div v-if="showAddedNotification" class="added-notification">
          ✓ Added to cart!
        </div>
      </transition>
    </div>
  </div>
</template>

<style scoped>
.product-card {
  background: linear-gradient(135deg, rgba(76, 34, 130, 0.25) 0%, rgba(107, 91, 149, 0.15) 100%);
  border: 1.5px solid rgba(0, 212, 255, 0.15);
  border-radius: 14px;
  overflow: hidden;
  transition: all var(--transition-normal);
  cursor: pointer;
  position: relative;
}

.product-card:hover {
  transform: translateY(-15px);
  border-color: rgba(0, 212, 255, 0.35);
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1) 0%, rgba(107, 91, 149, 0.2) 100%);
  box-shadow: 0 24px 60px rgba(0, 212, 255, 0.25);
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
  transform: scale(1.15);
}

.favorite-btn {
  position: absolute;
  top: var(--spacing-md);
  right: var(--spacing-md);
  background: rgba(255, 255, 255, 0.95);
  border: 2px solid rgba(0, 212, 255, 0.3);
  color: #ff006e;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.3rem;
  transition: all var(--transition-normal);
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
}

.favorite-btn:hover {
  transform: scale(1.15);
  background: #ff006e;
  color: white;
  border-color: #ff006e;
}

.favorite-btn.active {
  background: #ff006e;
  color: white;
  border-color: #ff006e;
  animation: heartBeat 0.5s ease;
}

@keyframes heartBeat {
  0%, 100% { transform: scale(1); }
  25% { transform: scale(1.3); }
  50% { transform: scale(1.1); }
}

.badge {
  position: absolute;
  top: var(--spacing-md);
  left: var(--spacing-md);
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.85rem;
  backdrop-filter: blur(10px);
}

.badge.sale {
  background: linear-gradient(135deg, #ff006e 0%, #ff3a44 100%);
  box-shadow: 0 4px 12px rgba(255, 0, 110, 0.4);
}

.badge.hot {
  background: linear-gradient(135deg, #ffa500 0%, #ff6b00 100%);
  box-shadow: 0 4px 12px rgba(255, 165, 0, 0.4);
}

.badge.new {
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
  box-shadow: 0 4px 12px rgba(0, 212, 255, 0.4);
}

.product-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(42, 13, 69, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn var(--transition-normal);
  backdrop-filter: blur(5px);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.quick-view-btn {
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
  color: #1a0d2e;
  border: none;
  padding: var(--spacing-md) var(--spacing-xl);
  border-radius: 6px;
  font-weight: 700;
  cursor: pointer;
  transition: all var(--transition-normal);
  box-shadow: 0 8px 20px rgba(0, 212, 255, 0.4);
}

.quick-view-btn:hover {
  transform: scale(1.08);
  box-shadow: 0 12px 30px rgba(0, 212, 255, 0.6);
}

.product-info {
  padding: var(--spacing-lg);
}

.product-name {
  font-size: 1rem;
  margin-bottom: var(--spacing-sm);
  color: white;
  height: 2.4em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  font-weight: 600;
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
  letter-spacing: 3px;
  text-shadow: 0 2px 6px rgba(255, 193, 7, 0.2);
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
  font-size: 1.3rem;
  font-weight: 700;
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.original-price {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.5);
  text-decoration: line-through;
}

.add-to-cart-btn {
  width: 100%;
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
  color: #1a0d2e;
  border: none;
  padding: 10px var(--spacing-md);
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: all var(--transition-normal);
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 6px 18px rgba(0, 212, 255, 0.25);
}

.add-to-cart-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 28px rgba(0, 212, 255, 0.4);
}

.add-to-cart-btn:active {
  transform: translateY(-1px);
}

.added-notification {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
  color: #1a0d2e;
  padding: var(--spacing-sm) var(--spacing-lg);
  border-radius: 20px;
  font-weight: 700;
  font-size: 0.85rem;
  animation: slideUp 0.3s ease;
  white-space: nowrap;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
