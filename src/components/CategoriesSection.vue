<script setup>
const categories = [
  {
    id: 1,
    name: 'Gaming Mice',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop',
    count: '245 products',
    icon: '🖱️'
  },
  {
    id: 2,
    name: 'Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    count: '189 products',
    icon: '🎧'
  },
  {
    id: 3,
    name: 'Gaming Keyboards',
    image: 'https://images.unsplash.com/photo-1587829191301-7f02c1c65b7d?w=400&h=400&fit=crop',
    count: '156 products',
    icon: '⌨️'
  },
  {
    id: 4,
    name: 'Monitors',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    count: '98 products',
    icon: '🖥️'
  },
  {
    id: 5,
    name: 'Cables & Adapters',
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop',
    count: '324 products',
    icon: '🔌'
  },
  {
    id: 6,
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    count: '412 products',
    icon: '✨'
  }
]
</script>

<template>
  <section class="categories-section">
    <div class="categories-container">
      <div class="section-header">
        <h2>Browse by Category</h2>
        <p>Explore our wide selection of premium gaming and tech products</p>
      </div>

      <div class="categories-grid">
        <div v-for="category in categories" :key="category.id" class="category-card">
          <div class="category-image-wrapper">
            <img :src="category.image" :alt="category.name" class="category-image">
            <div class="category-overlay">
              <button class="explore-btn">Explore →</button>
            </div>
          </div>
          <div class="category-info">
            <span class="category-icon">{{ category.icon }}</span>
            <h3>{{ category.name }}</h3>
            <p class="product-count">{{ category.count }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.categories-section {
  background: linear-gradient(135deg, #1a0d2e 0%, #2a1a45 100%);
  padding: var(--spacing-2xl) 0;
  position: relative;
}

.categories-section::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.3), transparent);
}

.categories-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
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

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--spacing-xl);
}

.category-card {
  cursor: pointer;
  transition: all var(--transition-normal);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: rgba(76, 34, 130, 0.2);
  border: 1px solid rgba(0, 212, 255, 0.2);
}

.category-card:hover {
  transform: translateY(-8px);
  border-color: rgba(0, 212, 255, 0.4);
  background: rgba(76, 34, 130, 0.3);
  box-shadow: 0 20px 50px rgba(0, 212, 255, 0.15);
}

.category-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  background: linear-gradient(135deg, #2a1a45 0%, #3d2d5c 100%);
}

.category-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-normal);
}

.category-card:hover .category-image {
  transform: scale(1.1);
}

.category-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(42, 13, 69, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--transition-normal);
  backdrop-filter: blur(5px);
}

.category-card:hover .category-overlay {
  opacity: 1;
}

.explore-btn {
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
  color: #1a0d2e;
  border: none;
  padding: var(--spacing-md) var(--spacing-xl);
  border-radius: 6px;
  font-weight: 700;
  cursor: pointer;
  transition: all var(--transition-normal);
}

.explore-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(0, 212, 255, 0.4);
}

.category-info {
  padding: var(--spacing-lg);
  text-align: center;
  color: white;
}

.category-icon {
  font-size: 2rem;
  display: block;
  margin-bottom: var(--spacing-md);
}

.category-card h3 {
  font-size: 1.1rem;
  margin: 0 0 var(--spacing-sm) 0;
  color: white;
}

.product-count {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

@media (max-width: 768px) {
  .section-header h2 {
    font-size: 1.8rem;
  }

  .categories-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--spacing-lg);
  }

  .category-card {
    border-radius: 8px;
  }

  .category-icon {
    font-size: 1.5rem;
  }

  .category-card h3 {
    font-size: 0.95rem;
  }
}
</style>
