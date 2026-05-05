<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { cartItems, isCartOpen, cartCount, cartTotal, removeFromCart, updateQuantity } from '../stores/cart.js'

const router = useRouter()
const searchQuery = ref('')
const selectedCategory = ref('All')
const isMenuOpen = ref(false)

const categories = ['All', 'Gaming', 'Audio', 'Accessories', 'Keyboards', 'Mice']

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const toggleCart = () => {
  isCartOpen.value = !isCartOpen.value
}
</script>

<template>
  <header class="header">
    <div class="header-container">
      <div class="logo-section">
        <router-link to="/" class="logo">⚡ VoxStore</router-link>
      </div>

      <nav class="nav-menu" :class="{ active: isMenuOpen }">
        <router-link to="/" class="nav-link">Home</router-link>
        <a href="#" class="nav-link">Shop</a>
        <a href="#" class="nav-link">Deals</a>
      </nav>

      <select v-model="selectedCategory" class="category-select">
            <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>

      <div class="header-center">
        <div class="search-bar">
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Search products..."
            class="search-input"
          >
          <button class="search-btn">🔍</button>
        </div>
      </div>

      <div class="header-right">
        <a href="#" class="auth-link">Login</a>
        <router-link to="/register" class="auth-link sign-up">Sign Up</router-link>
        <button class="cart-btn" @click="toggleCart">
          🛒
          <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
        </button>
      </div>

      <button class="menu-toggle" @click="toggleMenu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <!-- Shopping Cart Sidebar -->
    <transition name="slide">
      <div v-if="isCartOpen" class="cart-sidebar">
        <div class="cart-header">
          <h3>Shopping Cart</h3>
          <button class="close-btn" @click="toggleCart">✕</button>
        </div>

        <div v-if="cartItems.length === 0" class="empty-cart">
          <p>🛒 Your cart is empty</p>
        </div>

        <div v-else>
          <div class="cart-items">
            <div v-for="item in cartItems" :key="item.id" class="cart-item">
              <img :src="item.image" :alt="item.name" class="item-image">
              <div class="item-details">
                <h4>{{ item.name }}</h4>
                <p class="item-price">${{ item.price }}</p>
                <div class="quantity-control">
                  <button @click="updateQuantity(item.id, item.quantity - 1)">−</button>
                  <span>{{ item.quantity }}</span>
                  <button @click="updateQuantity(item.id, item.quantity + 1)">+</button>
                </div>
              </div>
              <button class="remove-btn" @click="removeFromCart(item.id)">🗑️</button>
            </div>
          </div>

          <div class="cart-footer">
            <div class="cart-total">
              <strong>Total:</strong>
              <strong>${{ cartTotal.toFixed(2) }}</strong>
            </div>
            <button class="checkout-btn">Checkout</button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Cart Overlay -->
    <div v-if="isCartOpen" class="cart-overlay" @click="toggleCart"></div>
  </header>
</template>

<style scoped>
.header {
  background: linear-gradient(135deg, #1f0835 0%, #2d1145 100%);
  color: white;
  padding: var(--spacing-md) 0;
  position: sticky;
  top: 0;
  z-index: 999;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
  border-bottom: 1px solid rgba(0, 212, 255, 0.1);
  backdrop-filter: blur(10px);
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-lg);
}

.logo {
  font-size: 1.5rem;
  margin: 0;
  font-weight: 800;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all var(--transition-normal);
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-decoration: none;
  display: block;
}

.logo:hover {
  transform: scale(1.08);
  filter: drop-shadow(0 0 8px rgba(0, 212, 255, 0.5));
}

.nav-menu {
  display: flex;
  gap: var(--spacing-2xl);
  flex: 0;
}

.nav-link {
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
  position: relative;
  transition: all var(--transition-normal);
  font-size: 0.95rem;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: 4px;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #00d4ff, #0099ff);
  transition: width var(--transition-normal);
}

.nav-link:hover {
  color: #00d4ff;
  background: rgba(0, 212, 255, 0.1);
}

.nav-link:hover::after {
  width: 100%;
}

.header-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.search-bar {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  overflow: hidden;
  transition: all var(--transition-normal);
  max-width: 450px;
  width: 100%;
  border: 1px solid rgba(0, 212, 255, 0.15);
  backdrop-filter: blur(10px);
}

.search-bar:focus-within {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(0, 212, 255, 0.4);
  box-shadow: 0 0 25px rgba(0, 212, 255, 0.25);
}

.category-select {
  border: 1px solid rgba(0, 212, 255, 0.15);
  background: rgba(255, 255, 255, 0.08);
  color: white;
  width: fit-content;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  border-radius: 6px;
  transition: all var(--transition-normal);
  backdrop-filter: blur(10px);
}

.category-select:hover {
  border-color: rgba(0, 212, 255, 0.3);
  background: rgba(255, 255, 255, 0.12);
}

.category-select option {
  background: #1f0835;
  color: white;
}

.search-input {
  border: none;
  background: transparent;
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  flex: 1;
  font-size: 0.9rem;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.search-input:focus {
  outline: none;
}

.search-btn {
  background: none;
  border: none;
  color: #00d4ff;
  cursor: pointer;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: 1rem;
  transition: transform var(--transition-normal);
}

.search-btn:hover {
  transform: scale(1.2);
}

.header-right {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  flex-shrink: 0;
}

.auth-link {
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
  font-size: 0.9rem;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all var(--transition-normal);
  border: 1px solid transparent;
}

.auth-link:hover {
  background: rgba(0, 212, 255, 0.1);
  color: #00d4ff;
  border-color: rgba(0, 212, 255, 0.2);
}

.auth-link.sign-up {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.2) 0%, rgba(0, 212, 255, 0.05) 100%);
  border: 1.5px solid rgba(0, 212, 255, 0.3);
  padding: 8px 20px;
}

.auth-link.sign-up:hover {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.3) 0%, rgba(0, 212, 255, 0.1) 100%);
  border-color: rgba(0, 212, 255, 0.5);
  box-shadow: 0 4px 15px rgba(0, 212, 255, 0.2);
}

.cart-btn {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.15) 0%, rgba(0, 212, 255, 0.05) 100%);
  border: 1.5px solid rgba(0, 212, 255, 0.25);
  color: white;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  position: relative;
  transition: all var(--transition-normal);
}

.cart-btn:hover {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.25) 0%, rgba(0, 212, 255, 0.08) 100%);
  border-color: rgba(0, 212, 255, 0.4);
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 212, 255, 0.25);
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: linear-gradient(135deg, #ff006e 0%, #ff3a44 100%);
  color: white;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  box-shadow: 0 4px 12px rgba(255, 0, 110, 0.4);
}

.cart-sidebar {
  position: fixed;
  right: 0;
  top: 60px;
  width: 400px;
  height: calc(100vh - 60px);
  background: linear-gradient(135deg, #1a0d2e 0%, #2a1a45 100%);
  border-left: 1px solid rgba(0, 212, 255, 0.2);
  display: flex;
  flex-direction: column;
  z-index: 1000;
  box-shadow: -8px 0 32px rgba(0, 0, 0, 0.5);
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-lg);
  border-bottom: 1.5px solid rgba(0, 212, 255, 0.15);
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.05) 0%, transparent 100%);
}

.cart-header h3 {
  margin: 0;
  color: white;
  font-size: 1.3rem;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  transition: transform var(--transition-normal);
}

.close-btn:hover {
  transform: rotate(90deg);
}

.empty-cart {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: rgba(255, 255, 255, 0.6);
  text-align: center;
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-lg);
  gap: var(--spacing-md);
  display: flex;
  flex-direction: column;
}

.cart-item {
  display: flex;
  gap: var(--spacing-md);
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.08) 0%, rgba(0, 212, 255, 0.02) 100%);
  padding: var(--spacing-md);
  border-radius: 10px;
  border: 1px solid rgba(0, 212, 255, 0.15);
  transition: all var(--transition-normal);
}

.cart-item:hover {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.12) 0%, rgba(0, 212, 255, 0.04) 100%);
  border-color: rgba(0, 212, 255, 0.25);
}

.item-image {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid rgba(0, 212, 255, 0.1);
}

.item-details {
  flex: 1;
  color: white;
}

.item-details h4 {
  margin: 0 0 var(--spacing-sm) 0;
  font-size: 0.9rem;
}

.item-price {
  color: #00d4ff;
  font-weight: 600;
  margin: 0 0 var(--spacing-sm) 0;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  background: rgba(255, 255, 255, 0.1);
  width: fit-content;
  border-radius: 4px;
  padding: 2px;
}

.quantity-control button {
  background: none;
  border: none;
  color: #00d4ff;
  cursor: pointer;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-normal);
}

.quantity-control button:hover {
  background: rgba(0, 212, 255, 0.2);
  border-radius: 3px;
}

.quantity-control span {
  color: white;
  min-width: 20px;
  text-align: center;
}

.remove-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  transition: transform var(--transition-normal);
  padding: var(--spacing-sm);
}

.remove-btn:hover {
  transform: scale(1.2);
}

.cart-footer {
  padding: var(--spacing-lg);
  border-top: 1px solid rgba(0, 212, 255, 0.2);
  background: rgba(0, 0, 0, 0.2);
}

.cart-total {
  display: flex;
  justify-content: space-between;
  color: white;
  margin-bottom: var(--spacing-lg);
  font-size: 1.1rem;
}

.checkout-btn {
  width: 100%;
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
  color: #1a0d2e;
  border: none;
  padding: 12px var(--spacing-md);
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all var(--transition-normal);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.checkout-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(0, 212, 255, 0.5);
}

.checkout-btn:active {
  transform: translateY(-1px);
}

.cart-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 998;
  animation: fadeIn var(--transition-normal);
}

.slide-enter-active, .slide-leave-active {
  transition: all var(--transition-normal);
}

.slide-enter-from {
  transform: translateX(100%);
}

.slide-leave-to {
  transform: translateX(100%);
}

.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--spacing-sm);
}

.menu-toggle span {
  width: 25px;
  height: 3px;
  background: white;
  border-radius: 2px;
  transition: all var(--transition-normal);
}

@media (max-width: 768px) {
  .header-container {
    flex-wrap: wrap;
    padding: 0 var(--spacing-lg);
    gap: var(--spacing-lg);
  }

  .nav-menu {
    display: none;
  }

  .nav-menu.active {
    display: flex;
  }

  .menu-toggle {
    display: flex;
  }

  .header-center {
    order: 3;
    width: 100%;
  }

  .search-bar {
    max-width: 100%;
  }

  .header-right {
    order: 2;
  }

  .cart-sidebar {
    width: 100%;
    max-width: 100%;
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Router link styling */
router-link {
  text-decoration: none;
  color: inherit;
}

.nav-link[href],
.auth-link[href] {
  color: inherit;
  text-decoration: none;
}
</style>
