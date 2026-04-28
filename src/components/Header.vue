<script setup>
import { ref } from 'vue'

const cartCount = ref(0)
const searchQuery = ref('')
const selectedCategory = ref('All')
const isMenuOpen = ref(false)

const categories = ['All', 'Electronics', 'Gaming', 'Accessories', 'Audio']

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <header class="header">
    <div class="header-container">
      <div class="logo-section">
        <h1 class="logo">VoxStore</h1>
      </div>

      <nav class="nav-menu" :class="{ active: isMenuOpen }">
        <a href="#" class="nav-link">Home</a>
        <a href="#" class="nav-link">Shop</a>
      </nav>

      <div class="header-center">
        <div class="search-bar">
          <select v-model="selectedCategory" class="category-select">
            <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
          </select>
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Search..."
            class="search-input"
          >
          <button class="search-btn">🔍</button>
        </div>
      </div>

      <div class="header-right">
        <a href="#" class="auth-link">Login</a>
        <a href="#" class="auth-link sign-up">Sign Up</a>
        <button class="cart-btn">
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
  </header>
</template>

<style scoped>
.header {
  background: linear-gradient(135deg, #2a0d45 0%, #3d1a5c 100%);
  color: white;
  padding: var(--spacing-md) 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: var(--shadow-md);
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

.logo-section {
  flex-shrink: 0;
}

.logo {
  font-size: 1.4rem;
  margin: 0;
  font-weight: 800;
  letter-spacing: 0px;
  cursor: pointer;
  transition: transform var(--transition-normal);
}

.logo:hover {
  transform: scale(1.05);
}

.nav-menu {
  display: flex;
  gap: var(--spacing-2xl);
  flex: 0;
}

.nav-link {
  color: white;
  font-weight: 500;
  position: relative;
  transition: color var(--transition-normal);
  font-size: 0.95rem;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 0;
  height: 2px;
  background: white;
  transition: width var(--transition-normal);
}

.nav-link:hover {
  color: var(--accent-lighter);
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
  background: rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  overflow: hidden;
  transition: background var(--transition-normal);
  max-width: 400px;
  width: 100%;
}

.search-bar:focus-within {
  background: rgba(255, 255, 255, 0.15);
}

.category-select {
  border: none;
  background: transparent;
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: 0.85rem;
  cursor: pointer;
  outline: none;
}

.category-select option {
  background: var(--primary-main);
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
  color: rgba(255, 255, 255, 0.6);
}

.search-input:focus {
  outline: none;
}

.search-btn {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: 1rem;
  transition: transform var(--transition-normal);
}

.search-btn:hover {
  transform: scale(1.1);
}

.header-right {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
  flex-shrink: 0;
}

.auth-link {
  color: white;
  font-weight: 500;
  font-size: 0.9rem;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: 4px;
  transition: all var(--transition-normal);
}

.auth-link:hover {
  background: rgba(255, 255, 255, 0.1);
}

.auth-link.sign-up {
  background: rgba(255, 255, 255, 0.15);
  padding: var(--spacing-sm) var(--spacing-lg);
}

.auth-link.sign-up:hover {
  background: rgba(255, 255, 255, 0.25);
}

.cart-btn {
  background: none;
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  position: relative;
  transition: all var(--transition-normal);
}

.cart-btn:hover {
  border-color: rgba(255, 255, 255, 0.6);
  transform: translateY(-2px);
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #ff6b6b;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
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
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    background: var(--primary-main);
    padding: var(--spacing-xl);
    gap: var(--spacing-lg);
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

  .nav-link::after {
    display: none;
  }
}
</style>
