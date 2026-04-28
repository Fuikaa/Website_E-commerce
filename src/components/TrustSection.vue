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
}

.trust-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
}

.trust-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-2xl);
}

.trust-card {
  text-align: center;
  color: white;
}

.trust-icon {
  font-size: 2.5rem;
  margin-bottom: var(--spacing-lg);
}

.trust-card h3 {
  font-size: 1.2rem;
  margin-bottom: var(--spacing-md);
  color: white;
}

.trust-card p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 0;
}

@media (max-width: 768px) {
  .trust-grid {
    gap: var(--spacing-xl);
  }

  .trust-card h3 {
    font-size: 1rem;
  }

  .trust-card p {
    font-size: 0.85rem;
  }
}
</style>
