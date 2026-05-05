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
  position: relative;
  overflow: hidden;
}

.testimonials-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 10% 50%, rgba(0, 212, 255, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 90% 50%, rgba(107, 91, 149, 0.05) 0%, transparent 50%);
  pointer-events: none;
}

.testimonials-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
  position: relative;
  z-index: 1;
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.section-header h2 {
  font-size: 2.2rem;
  margin-bottom: var(--spacing-md);
  color: white;
  font-weight: 900;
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
  background: linear-gradient(135deg, rgba(107, 91, 149, 0.12) 0%, rgba(76, 34, 130, 0.08) 100%);
  border: 1.5px solid rgba(0, 212, 255, 0.15);
  padding: var(--spacing-xl);
  border-radius: 12px;
  color: white;
  transition: all var(--transition-normal);
  position: relative;
  overflow: hidden;
}

.testimonial-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #00d4ff, #6b5b95, transparent);
  opacity: 0;
  transition: opacity var(--transition-normal);
}

.testimonial-card:hover {
  border-color: rgba(0, 212, 255, 0.3);
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1) 0%, rgba(107, 91, 149, 0.15) 100%);
  transform: translateY(-5px);
  box-shadow: 0 12px 40px rgba(0, 212, 255, 0.15);
}

.testimonial-card:hover::before {
  opacity: 1;
}

.stars {
  font-size: 1.3rem;
  color: #ffc107;
  margin-bottom: var(--spacing-md);
  letter-spacing: 3px;
  display: inline-block;
  text-shadow: 0 2px 8px rgba(255, 193, 7, 0.2);
}

.testimonial-text {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.95rem;
  line-height: 1.7;
  margin: 0 0 var(--spacing-lg) 0;
  font-weight: 300;
}

.customer-info {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.15) 0%, rgba(107, 91, 149, 0.15) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  border: 1.5px solid rgba(0, 212, 255, 0.2);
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
