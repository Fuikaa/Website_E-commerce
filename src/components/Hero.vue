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
      <div class="hero-image">
        <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop" alt="Gaming Mouse">
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background: linear-gradient(135deg, #1a0d2e 0%, #2a1a45 100%);
  padding: var(--spacing-2xl) 0;
  min-height: 500px;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-2xl);
  align-items: center;
}

.hero-content {
  color: white;
  animation: slideUp 0.8s ease-out;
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
  letter-spacing: 2px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: var(--spacing-lg);
}

.hero-title {
  font-size: 2.8rem;
  font-weight: 800;
  margin-bottom: var(--spacing-lg);
  letter-spacing: -1px;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 0.95rem;
  margin-bottom: var(--spacing-2xl);
  opacity: 0.9;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.7;
}

.cta-button {
  background: #6b5b95;
  color: white;
  border: none;
  padding: var(--spacing-md) var(--spacing-2xl);
  font-size: 0.9rem;
  font-weight: 700;
  border-radius: 4px;
  cursor: pointer;
  transition: all var(--transition-normal);
  letter-spacing: 0.5px;
}

.cta-button:hover {
  background: #7a6ba5;
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.cta-button:active {
  transform: translateY(-1px);
}

.hero-image {
  display: flex;
  align-items: center;
  justify-content: center;
  animation: slideInRight 0.8s ease-out;
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.hero-image img {
  max-width: 100%;
  height: auto;
  filter: drop-shadow(0 30px 60px rgba(0, 0, 0, 0.4));
  border-radius: 20px;
}

@media (max-width: 1024px) {
  .hero-container {
    grid-template-columns: 1fr;
  }

  .hero-image {
    order: -1;
  }

  .hero-title {
    font-size: 2rem;
  }
}

@media (max-width: 768px) {
  .hero {
    min-height: 350px;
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
