<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const showCategoryDropdown = ref(false)

const categories = [
  'Mice & Mousepads',
  'Keyboards',
  'Headsets',
  'Monitors',
  'Accessories'
]
</script>

<template>
  <nav class="navbar">
    <div class="navbar-content">
      <!-- Logo -->
      <div class="navbar-logo">
        <span class="logo-text">VoxStore</span>
      </div>

      <!-- Center Menu & Search -->
      <div class="navbar-center">
        <div class="nav-menu">
          <a href="#" class="nav-link">Home</a>
          <a href="#" class="nav-link">Shop</a>
          
          <!-- Category Dropdown -->
          <div class="category-dropdown" @mouseover="showCategoryDropdown = true" @mouseleave="showCategoryDropdown = false">
            <span class="nav-link with-arrow">
              Category
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </span>
            <div v-show="showCategoryDropdown" class="dropdown-menu">
              <a v-for="cat in categories" :key="cat" href="#" class="dropdown-item">
                {{ cat }}
              </a>
            </div>
          </div>
        </div>

        <!-- Search Bar -->
        <div class="search-bar">
          <input type="text" placeholder="Search products...">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M7.5 13.5C10.8137 13.5 13.5 10.8137 13.5 7.5C13.5 4.18629 10.8137 1.5 7.5 1.5C4.18629 1.5 1.5 4.18629 1.5 7.5C1.5 10.8137 4.18629 13.5 7.5 13.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M14.5 14.5L11.5 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </div>
      </div>

      <!-- Right Actions -->
      <div class="navbar-actions">
        <!-- Cart Icon -->
        <button class="icon-btn">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M2 2H4L5.5 12.5C5.65 13.5 6.5 14.25 7.5 14.25H15.5C16.5 14.25 17.35 13.5 17.5 12.5L19 5H5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="7.5" cy="17.5" r="1" fill="currentColor"/>
            <circle cx="15.5" cy="17.5" r="1" fill="currentColor"/>
          </svg>
        </button>

        <!-- Auth Buttons -->
        <button class="btn-login">Login</button>
        <button class="btn-signup">Sign Up</button>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: #2a1f45;
  border-bottom: 1px solid rgba(139, 92, 246, 0.2);
  padding: 16px 0;
  backdrop-filter: blur(10px);
}

.navbar-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
}

.navbar-logo {
  flex-shrink: 0;
}

.logo-text {
  font-size: 24px;
  font-weight: 900;
  color: white;
  letter-spacing: -0.5px;
  background: linear-gradient(135deg, #a78bfa 0%, #c084fc 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-family: 'Rajdhani', sans-serif;
}

.navbar-center {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 40px;
}

.nav-menu {
  display: flex;
  gap: 40px;
  align-items: center;
}

.nav-link {
  color: #d1d5db;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.3s ease;
  display: flex;
  align-items: center;
  gap: 6px;
  position: relative;
}

.nav-link:hover {
  color: #a78bfa;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #a78bfa, #c084fc);
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

.with-arrow {
  cursor: pointer;
}

.category-dropdown {
  position: relative;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background: #1f1535;
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 12px;
  margin-top: 12px;
  min-width: 200px;
  padding: 12px 0;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-item {
  display: block;
  padding: 12px 20px;
  color: #d1d5db;
  text-decoration: none;
  font-size: 13px;
  transition: all 0.2s ease;
}

.dropdown-item:hover {
  background: rgba(139, 92, 246, 0.2);
  color: #a78bfa;
  padding-left: 24px;
}

.search-bar {
  flex: 1;
  max-width: 300px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(139, 92, 246, 0.2);
  border-radius: 10px;
  display: flex;
  align-items: center;
  transition: all 0.3s ease;
  padding: 0 10px;
}

.search-bar:focus-within {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(139, 92, 246, 0.5);
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
}

.search-bar input {
  flex: 1;
  background: none;
  border: none;
  color: white;
  font-size: 13px;
  outline: none;
  padding: 1rem 0;
}

.search-bar input::placeholder {
  color: #6b7280;
}

.search-bar svg {
  color: #9ca3af;
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.icon-btn {
  background: none;
  border: none;
  color: #d1d5db;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.3s ease;
}

.icon-btn:hover {
  color: #a78bfa;
}

.btn-login {
  background: none;
  border: none;
  color: #d1d5db;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.3s ease;
  padding: 8px 16px;
}

.btn-login:hover {
  color: #a78bfa;
}

.btn-signup {
  background: transparent;
  border: 1.5px solid #a78bfa;
  color: #a78bfa;
  padding: 8px 20px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-signup:hover {
  background: rgba(167, 139, 250, 0.1);
  border-color: #c084fc;
  color: #c084fc;
}

@media (max-width: 1024px) {
  .navbar-content {
    padding: 0 30px;
    gap: 20px;
  }

  .navbar-center {
    gap: 20px;
  }

  .nav-menu {
    gap: 20px;
  }

  .search-bar {
    max-width: 200px;
  }
}

@media (max-width: 768px) {
  .navbar-content {
    padding: 0 16px;
    gap: 12px;
  }

  .nav-menu {
    display: none;
  }

  .search-bar {
    display: none;
  }
}
</style>
