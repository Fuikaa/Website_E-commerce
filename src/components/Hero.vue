<script setup></script>

<template>
  <section class="hero">
    <div class="hero-container">
      <div class="hero-content">
        <span class="hero-label">EXCLUSIVE BRANDS</span>
        <h2 class="hero-title">Level Up Your Gear. Game Like a Pro.</h2>
        <p class="hero-subtitle">Lorem ipsum dolor sit amet consectetur. Tincidunt venenatis vitrius. Vestibulum tincidunt sed sollicitudin. Vivae maecenas ultricies sed venenatis. Vitae maecenas ultricies sed suspendisse.</p>
        <button class="cta-button">GO TO SHOP</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0) 100%), url('../assets/hero.png') center/cover no-repeat;
  padding: var(--spacing-2xl) 0;
  min-height: 700px;
  display: flex;
  align-items: center;
  overflow: hidden;
  position: relative;
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
}

.hero-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-2xl);
  align-items: center;
  width: 100%;
  position: relative;
  z-index: 2;
}

.hero-content {
  color: white;
  animation: slideUp 0.8s ease-out;
  max-width: 550px;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-label {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: var(--spacing-lg);
  background: rgba(107, 91, 149, 0.3);
  padding: 6px 16px;
  border-radius: 4px;
  backdrop-filter: blur(10px);
}

.hero-title {
  font-size: 3.2rem;
  font-weight: 900;
  margin-bottom: var(--spacing-lg);
  letter-spacing: -1.5px;
  line-height: 1.15;
  text-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
}

.hero-subtitle {
  font-size: 1rem;
  margin-bottom: var(--spacing-2xl);
  opacity: 0.95;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.8;
  font-weight: 300;
}

.cta-button {
  background: #6b5b95;
  color: white;
  border: none;
  padding: 14px 40px;
  font-size: 0.95rem;
  font-weight: 700;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  box-shadow: 0 8px 24px rgba(107, 91, 149, 0.3);
}

.cta-button:hover {
  background: #8a7aa8;
  transform: translateY(-4px);
  box-shadow: 0 14px 36px rgba(107, 91, 149, 0.5);
}

.cta-button:active {
  transform: translateY(-2px);
}

@media (max-width: 1024px) {
  .hero-container {
    grid-template-columns: 1fr;
  }

  .hero-title {
    font-size: 2rem;
  }
}

@media (max-width: 768px) {
  .hero {
    min-height: 450px;
    padding: var(--spacing-xl) 0;
  }

  .hero-container {
    gap: var(--spacing-lg);
  }

  .hero-title {
    font-size: 1.5rem;
  }

  .hero-subtitle {
    font-size: 0.85rem;
    margin-bottom: var(--spacing-lg);
  }

  .cta-button {
    padding: var(--spacing-sm) var(--spacing-lg);
    font-size: 0.85rem;
  }
}
</style>
