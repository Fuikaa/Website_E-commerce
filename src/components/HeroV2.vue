<script setup>
import { ref, onMounted } from 'vue'
</script>

<template>
  <section class="hero">
    <div class="hero-background">
      <div class="hero-overlay"></div>
    </div>

    <div class="hero-content">
      <div class="hero-text">
        <span class="hero-label">EXCLUSIVE BRANDS</span>
        <h1 class="hero-title">Level Up Your Gear.<br>Dominate Your Game.</h1>
        <p class="hero-subtitle">Discover Premium Peripherals Engineered for Peak Performance</p>
        <button class="btn-cta">GO TO SHOP</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: url('../assets/hero.png') center/cover no-repeat;
}

.hero-background {
  position: absolute;
  inset: 0;
  background: 
    linear-gradient(135deg, rgba(167, 139, 250, 0.1) 0%, transparent 50%),
    linear-gradient(45deg, transparent 50%, rgba(192, 132, 252, 0.05) 100%);
  pointer-events: none;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(circle at 20% 50%, rgba(167, 139, 250, 0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(192, 132, 252, 0.1) 0%, transparent 50%);
}

.hero-content {
  max-width: 1400px;
  width: 100%;
  padding: 60px 40px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  position: relative;
  z-index: 2;
}

.hero-text {
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: slideInLeft 0.8s ease-out;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-40px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.hero-label {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #a78bfa;
  text-transform: uppercase;
  background: rgba(167, 139, 250, 0.1);
  padding: 8px 16px;
  border-radius: 20px;
  border: 1px solid rgba(167, 139, 250, 0.3);
  width: fit-content;
}

.hero-title {
  font-size: 56px;
  font-weight: 900;
  color: white;
  line-height: 1.2;
  letter-spacing: -1px;
  font-family: 'Rajdhani', sans-serif;
  background: linear-gradient(135deg, #ffffff 0%, #a78bfa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 18px;
  color: #9ca3af;
  line-height: 1.6;
  max-width: 400px;
  font-weight: 300;
}

.btn-cta {
  background: linear-gradient(135deg, #6b5ca5 0%, #8b5cf6 100%);
  color: white;
  border: none;
  padding: 16px 40px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  width: fit-content;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.3);
  position: relative;
  overflow: hidden;
}

.btn-cta::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
  pointer-events: none;
}

.btn-cta:hover::before {
  width: 300px;
  height: 300px;
}

.btn-cta:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 40px rgba(139, 92, 246, 0.4);
}



@media (max-width: 1024px) {
  .hero-title {
    font-size: 44px;
  }
}

@media (max-width: 640px) {
  .hero-content {
    padding: 30px 20px;
  }

  .hero-title {
    font-size: 32px;
  }

  .hero-subtitle {
    font-size: 15px;
  }

  .btn-cta {
    padding: 12px 32px;
    font-size: 12px;
  }
}
</style>
