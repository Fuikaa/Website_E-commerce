<script setup>
const testimonials = [
  {
    name: 'Mr. Something',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam non nisi et elit.',
    rating: 5,
    avatar: '👤'
  },
  {
    name: 'Mr. Something',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam non nisi et elit.',
    rating: 5,
    avatar: '👤'
  },
  {
    name: 'Mr. Something',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam non nisi et elit.',
    rating: 5,
    avatar: '👤'
  },
  {
    name: 'Mr. Something',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam non nisi et elit.',
    rating: 5,
    avatar: '👤'
  },
  {
    name: 'Mr. Something',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam non nisi et elit.',
    rating: 5,
    avatar: '👤'
  },
  {
    name: 'Mr. Something',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam non nisi et elit.',
    rating: 5,
    avatar: '👤'
  },
  {
    name: 'Mr. Something',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam non nisi et elit.',
    rating: 5,
    avatar: '👤'
  },
  {
    name: 'Mr. Something',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam non nisi et elit.',
    rating: 5,
    avatar: '👤'
  }
]
</script>

<template>
  <section class="testimonials-section">
    <div class="testimonials-container">
      <div class="section-header">
        <h2>Customer Testimonials</h2>
        <p>Some reviews of various products purchased by our customers you can see more when you want to buy our products.</p>
      </div>

      <div class="testimonials-grid">
        <div v-for="(testimonial, index) in testimonials" :key="index" class="testimonial-card">
          <div class="stars">
            <span v-for="n in testimonial.rating" :key="n">★</span>
          </div>
          <p class="testimonial-text">{{ testimonial.text }}</p>
          <div class="customer-info">
            <div class="avatar">{{ testimonial.avatar }}</div>
            <p class="customer-name">{{ testimonial.name }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.testimonials-section {
  background: linear-gradient(135deg, #1a0d2e 0%, #2a1a45 100%);
  padding: var(--spacing-2xl) 0;
}

.testimonials-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.section-header h2 {
  font-size: 2rem;
  margin-bottom: var(--spacing-md);
  color: white;
}

.section-header p {
  color: rgba(255, 255, 255, 0.7);
  max-width: 600px;
  margin: 0 auto;
  font-size: 0.95rem;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-xl);
}

.testimonial-card {
  background: rgba(107, 91, 149, 0.15);
  border: 1px solid rgba(184, 160, 212, 0.2);
  padding: var(--spacing-xl);
  border-radius: var(--radius-lg);
  color: white;
  transition: all var(--transition-normal);
}

.testimonial-card:hover {
  border-color: rgba(184, 160, 212, 0.4);
  background: rgba(107, 91, 149, 0.25);
}

.stars {
  font-size: 1.2rem;
  color: #ffc107;
  margin-bottom: var(--spacing-md);
  letter-spacing: 2px;
}

.testimonial-text {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: var(--spacing-lg);
  margin: 0 0 var(--spacing-lg) 0;
}

.customer-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.customer-name {
  font-weight: 600;
  font-size: 0.9rem;
  margin: 0;
  color: white;
}

@media (max-width: 768px) {
  .section-header h2 {
    font-size: 1.5rem;
  }

  .testimonials-grid {
    grid-template-columns: 1fr;
  }

  .testimonial-card {
    padding: var(--spacing-lg);
  }
}
</style>
