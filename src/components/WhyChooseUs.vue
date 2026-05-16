<script setup>
const features = [
  {
    id: 1,
    icon: '💎',
    title: 'Premium Product',
    description: 'Carefully curated selection of high-quality gaming peripherals from trusted brands worldwide'
  },
  {
    id: 2,
    icon: '❤️',
    title: '+1M Satisfied Customers',
    description: 'Join millions of gamers who trust VoxStore for their gaming setup needs',
    highlighted: true
  },
  {
    id: 3,
    icon: '📦',
    title: 'Warranty up to 2 Years',
    description: 'Complete peace of mind with comprehensive warranty coverage on all products'
  }
]
</script>

<template>
  <section class="why-choose-us">
    <div class="section-container">
      <div class="section-header">
        <h2 class="section-title">Why Choose Us</h2>
      </div>

      <div class="features-grid">
        <div v-for="(feature, index) in features" :key="feature.id" class="feature-card" :class="{ highlighted: feature.highlighted }">
          <div class="feature-icon">{{ feature.icon }}</div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-description">{{ feature.description }}</p>
          <div class="feature-shine"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why-choose-us {
  background: linear-gradient(135deg, #1a1625 0%, #2a1f45 100%);
  padding: 100px 40px;
  position: relative;
  overflow: hidden;
}

.why-choose-us::before {
  content: '';
  position: absolute;
  top: -100px;
  right: -100px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(167, 139, 250, 0.1) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.why-choose-us::after {
  content: '';
  position: absolute;
  bottom: -50px;
  left: -100px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(192, 132, 252, 0.08) 0%, transparent 70%);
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
  margin: 0;
  background: linear-gradient(135deg, #ffffff 0%, #a78bfa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.feature-card {
  background: linear-gradient(135deg, rgba(167, 139, 250, 0.08) 0%, rgba(192, 132, 252, 0.04) 100%);
  border: 1.5px solid rgba(167, 139, 250, 0.2);
  border-radius: 20px;
  padding: 40px 30px;
  text-align: center;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.5), transparent);
  pointer-events: none;
}

.feature-card:hover {
  border-color: rgba(167, 139, 250, 0.5);
  background: linear-gradient(135deg, rgba(167, 139, 250, 0.15) 0%, rgba(192, 132, 252, 0.08) 100%);
  transform: translateY(-8px);
  box-shadow: 0 20px 50px rgba(167, 139, 250, 0.15);
}

.feature-card.highlighted {
  border-color: rgba(167, 139, 250, 0.4);
  background: linear-gradient(135deg, rgba(167, 139, 250, 0.12) 0%, rgba(192, 132, 252, 0.06) 100%);
  transform: scale(1.05);
}

.feature-card.highlighted:hover {
  transform: translateY(-10px) scale(1.05);
  box-shadow: 0 30px 60px rgba(167, 139, 250, 0.25);
  border-color: rgba(167, 139, 250, 0.6);
}

.feature-shine {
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

.feature-card:hover .feature-shine {
  top: -30%;
  right: -30%;
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 20px;
  display: inline-block;
  animation: iconBounce 2s ease-in-out infinite;
}

.feature-card:nth-child(1) .feature-icon { animation-delay: 0s; }
.feature-card:nth-child(2) .feature-icon { animation-delay: 0.2s; }
.feature-card:nth-child(3) .feature-icon { animation-delay: 0.4s; }

@keyframes iconBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.feature-title {
  font-size: 20px;
  font-weight: 700;
  color: white;
  margin: 0 0 12px 0;
  font-family: 'Rajdhani', sans-serif;
}

.feature-description {
  font-size: 14px;
  color: #9ca3af;
  line-height: 1.6;
  margin: 0;
  font-weight: 300;
}

@media (max-width: 1024px) {
  .why-choose-us {
    padding: 80px 30px;
  }

  .features-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  .section-title {
    font-size: 40px;
  }

  .feature-card.highlighted {
    grid-column: 1 / -1;
    max-width: 50%;
    margin: 0 auto;
  }
}

@media (max-width: 640px) {
  .why-choose-us {
    padding: 60px 20px;
  }

  .section-header {
    margin-bottom: 50px;
  }

  .section-title {
    font-size: 32px;
  }

  .features-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .feature-card {
    padding: 30px 20px;
  }

  .feature-card.highlighted {
    grid-column: auto;
    max-width: 100%;
    transform: scale(1);
  }

  .feature-card.highlighted:hover {
    transform: translateY(-8px) scale(1);
  }

  .feature-icon {
    font-size: 40px;
  }
}
</style>
