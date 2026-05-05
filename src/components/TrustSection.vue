<script setup>
const features = [
  {
    icon: '💎',
    title: 'Premium Product',
    description: 'Etiam placerat felis sed bibendum dignissim nunc. Vestibulum tincidunt sed sollicitudin.'
  },
  {
    icon: '👥',
    title: '1M satisfied customers',
    description: 'Etiam placerat felis sed bibendum dignissim nunc. Vestibulum tincidunt sed sollicitudin.'
  },
  {
    icon: '🚚',
    title: 'Free delivery over Rp250,000',
    description: 'Etiam placerat felis sed bibendum dignissim nunc. Vestibulum tincidunt sed sollicitudin.'
  }
]
</script>

<template>
  <section class="trust-section">
    <div class="trust-container">
      <div class="trust-grid">
        <div v-for="(feature, index) in features" :key="index" class="trust-card">
          <div class="trust-icon">{{ feature.icon }}</div>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust-section {
  background: linear-gradient(135deg, #1a0d2e 0%, #2a1a45 100%);
  padding: var(--spacing-2xl) 0;
  position: relative;
  overflow: hidden;
}

.trust-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 25% 50%, rgba(0, 212, 255, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 75% 50%, rgba(107, 91, 149, 0.05) 0%, transparent 50%);
  pointer-events: none;
}

.trust-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
  position: relative;
  z-index: 1;
}

.trust-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-2xl);
}

.trust-card {
  text-align: center;
  color: white;
  padding: var(--spacing-xl);
  background: linear-gradient(135deg, rgba(107, 91, 149, 0.1) 0%, rgba(76, 34, 130, 0.08) 100%);
  border: 1.5px solid rgba(0, 212, 255, 0.15);
  border-radius: 12px;
  transition: all var(--transition-normal);
}

.trust-card:hover {
  border-color: rgba(0, 212, 255, 0.3);
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1) 0%, rgba(107, 91, 149, 0.15) 100%);
  transform: translateY(-6px);
  box-shadow: 0 16px 40px rgba(0, 212, 255, 0.12);
}

.trust-icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-lg);
  display: inline-block;
  background: rgba(0, 212, 255, 0.1);
  padding: var(--spacing-lg);
  border-radius: 12px;
  border: 1.5px solid rgba(0, 212, 255, 0.2);
}

.trust-card h3 {
  font-size: 1.3rem;
  margin-bottom: var(--spacing-md);
  color: white;
  font-weight: 700;
}

.trust-card p {
  color: rgba(255, 255, 255, 0.75);
  font-size: 0.95rem;
  line-height: 1.7;
  margin: 0;
  font-weight: 300;
}

@media (max-width: 768px) {
  .trust-section {
    padding: var(--spacing-xl) 0;
  }

  .trust-grid {
    gap: var(--spacing-xl);
  }

  .trust-card {
    padding: var(--spacing-lg);
  }

  .trust-icon {
    font-size: 2.5rem;
    padding: var(--spacing-md);
  }

  .trust-card h3 {
    font-size: 1.1rem;
  }

  .trust-card p {
    font-size: 0.9rem;
  }
}
</style>
