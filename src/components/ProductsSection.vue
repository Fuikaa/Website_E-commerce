<script setup>
const products = [
  {
    id: 1,
    name: 'Ajazz AJ139 P V3 MAX',
    subtitle: 'Wireless Three Mode - 8GB',
    price: 'Rp 570.000',
    rating: 5.0,
    reviews: 27,
    image: '🖱️'
  },
  {
    id: 2,
    name: 'Corsair K70 RGB Pro',
    subtitle: 'Mechanical Gaming Keyboard',
    price: 'Rp 2.450.000',
    rating: 5.0,
    reviews: 45,
    image: '⌨️'
  },
  {
    id: 3,
    name: 'SteelSeries Arctis Pro',
    subtitle: 'Wireless Gaming Headset',
    price: 'Rp 1.890.000',
    rating: 5.0,
    reviews: 62,
    image: '🎧'
  },
  {
    id: 4,
    name: 'Razer Viper V3',
    subtitle: 'Ultra-light Gaming Mouse',
    price: 'Rp 1.200.000',
    rating: 5.0,
    reviews: 38,
    image: '🖱️'
  },
  {
    id: 5,
    name: 'LG UltraGear 27GP850',
    subtitle: '240Hz Gaming Monitor',
    price: 'Rp 4.500.000',
    rating: 5.0,
    reviews: 51,
    image: '🖥️'
  },
  {
    id: 6,
    name: 'SCUF Instinct Pro',
    subtitle: 'Professional Gaming Controller',
    price: 'Rp 1.450.000',
    rating: 5.0,
    reviews: 29,
    image: '🎮'
  },
  {
    id: 7,
    name: 'HyperX Cloud Revolver S',
    subtitle: 'Spatial Audio Gaming Headset',
    price: 'Rp 1.650.000',
    rating: 5.0,
    reviews: 34,
    image: '🎧'
  },
  {
    id: 8,
    name: 'Logitech G Pro X Superlight',
    subtitle: 'Ultra-Light Wireless Mouse',
    price: 'Rp 1.350.000',
    rating: 5.0,
    reviews: 47,
    image: '🖱️'
  }
]
</script>

<template>
  <section class="products-section">
    <div class="section-container">
      <div class="section-header">
        <h2 class="section-title">Most Purchased Products this Month</h2>
        <p class="section-subtitle">Explore our best-selling gaming peripherals</p>
      </div>

      <div class="products-grid">
        <div v-for="product in products" :key="product.id" class="product-card">
          <div class="product-image">
            <div class="image-placeholder">{{ product.image }}</div>
          </div>
          
          <div class="product-info">
            <h3 class="product-name">{{ product.name }}</h3>
            <p class="product-subtitle">{{ product.subtitle }}</p>
            
            <div class="product-footer">
              <div class="product-price">{{ product.price }}</div>
              <div class="product-rating">
                <span class="star">⭐</span>
                <span class="rating-value">{{ product.rating }}</span>
                <span class="reviews">{{ product.reviews }} Terjual</span>
              </div>
            </div>
          </div>

          <div class="product-shine"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.products-section {
  background: #1a1625;
  padding: 100px 40px;
  position: relative;
  overflow: hidden;
}

.products-section::before {
  content: '';
  position: absolute;
  top: -100px;
  left: -100px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(167, 139, 250, 0.08) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.section-container {
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.section-header {
  text-align: center;
  margin-bottom: 80px;
}

.section-title {
  font-size: 48px;
  font-weight: 900;
  color: white;
  font-family: 'Rajdhani', sans-serif;
  letter-spacing: -0.5px;
  margin: 0 0 16px 0;
  background: linear-gradient(135deg, #ffffff 0%, #a78bfa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-subtitle {
  font-size: 16px;
  color: #9ca3af;
  margin: 0;
  font-weight: 300;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-bottom: 24px;
}

.product-card {
  background: linear-gradient(135deg, rgba(167, 139, 250, 0.06) 0%, rgba(192, 132, 252, 0.02) 100%);
  border: 1.5px solid rgba(167, 139, 250, 0.15);
  border-radius: 16px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.3), transparent);
  pointer-events: none;
  z-index: 10;
}

.product-card:hover {
  border-color: rgba(167, 139, 250, 0.4);
  background: linear-gradient(135deg, rgba(167, 139, 250, 0.1) 0%, rgba(192, 132, 252, 0.05) 100%);
  transform: translateY(-12px);
  box-shadow: 0 20px 50px rgba(167, 139, 250, 0.2);
}

.product-shine {
  position: absolute;
  top: -50%;
  right: -50%;
  width: 100px;
  height: 100px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  transition: all 0.4s ease;
}

.product-card:hover .product-shine {
  top: -30%;
  right: -30%;
}

.product-image {
  width: 100%;
  aspect-ratio: 1;
  background: linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid rgba(167, 139, 250, 0.1);
}

.product-image::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent 30%, rgba(167, 139, 250, 0.05) 50%, transparent 70%);
  transform: translateX(-100%);
  transition: transform 0.6s ease;
}

.product-card:hover .product-image::after {
  transform: translateX(100%);
}

.image-placeholder {
  font-size: 72px;
  animation: bounce 2s ease-in-out infinite;
}

.product-card:hover .image-placeholder {
  animation: none;
  transform: scale(1.1);
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.product-info {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  justify-content: space-between;
}

.product-name {
  font-size: 15px;
  font-weight: 700;
  color: white;
  margin: 0 0 6px 0;
  font-family: 'Rajdhani', sans-serif;
  line-height: 1.4;
}

.product-subtitle {
  font-size: 13px;
  color: #9ca3af;
  margin: 0 0 16px 0;
  font-weight: 300;
  line-height: 1.4;
}

.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.product-price {
  font-size: 16px;
  font-weight: 800;
  color: #a78bfa;
  font-family: 'Rajdhani', sans-serif;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}

.star {
  font-size: 14px;
}

.rating-value {
  color: white;
  font-weight: 600;
}

.reviews {
  color: #6b7280;
  font-weight: 400;
}

@media (max-width: 1200px) {
  .products-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 1024px) {
  .products-section {
    padding: 80px 30px;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .section-title {
    font-size: 40px;
  }

  .product-image {
    aspect-ratio: 1;
  }

  .image-placeholder {
    font-size: 56px;
  }
}

@media (max-width: 640px) {
  .products-section {
    padding: 60px 20px;
  }

  .section-header {
    margin-bottom: 50px;
  }

  .section-title {
    font-size: 32px;
  }

  .products-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .product-info {
    padding: 16px;
  }

  .product-name {
    font-size: 14px;
  }

  .product-price {
    font-size: 15px;
  }

  .image-placeholder {
    font-size: 48px;
  }
}
</style>
