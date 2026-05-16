<script setup>
const testimonials = [
  {
    id: 1,
    name: 'Mr. Joko',
    role: 'Professional Esports Player',
    rating: 5,
    quote: 'VoxStore changed my gaming experience completely. The quality of products and customer service is outstanding. Highly recommended for all gamers!',
    avatar: '👨‍💼'
  },
  {
    id: 2,
    name: 'Mr. Ahmad',
    role: 'Content Creator',
    rating: 5,
    quote: 'I found everything I needed for my streaming setup at VoxStore. Fast shipping and authentic products. Definitely my go-to gaming peripherals store.',
    avatar: '🎬'
  },
  {
    id: 3,
    name: 'Mr. Raka',
    role: 'Casual Gamer',
    rating: 5,
    quote: 'Amazing selection and great prices! The warranty coverage gives me peace of mind. VoxStore is the best gaming peripheral shop I\'ve found.',
    avatar: '🎮'
  }
]
</script>

<template>
  <section class="testimonials-section">
    <div class="section-container">
      <div class="section-header">
        <span class="section-label">Stories by our customers</span>
        <h2 class="section-title">Players Feedback</h2>
        <p class="section-subtitle">Hear what our satisfied gamers have to say about VoxStore</p>
      </div>

      <div class="testimonials-grid">
        <div v-for="testimonial in testimonials" :key="testimonial.id" class="testimonial-card">
          <div class="testimonial-content">
            <div class="stars">
              <span v-for="n in testimonial.rating" :key="n" class="star">⭐</span>
            </div>

            <p class="quote">{{ testimonial.quote }}</p>

            <div class="author">
              <div class="avatar">{{ testimonial.avatar }}</div>
              <div class="author-info">
                <p class="author-name">{{ testimonial.name }}</p>
                <p class="author-role">{{ testimonial.role }}</p>
              </div>
            </div>
          </div>

          <div class="testimonial-shine"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.testimonials-section {
  background: linear-gradient(135deg, #1a1625 0%, #2a1f45 100%);
  padding: 100px 40px;
  position: relative;
  overflow: hidden;
}

.testimonials-section::before {
  content: '';
  position: absolute;
  top: -100px;
  right: -100px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(192, 132, 252, 0.1) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.testimonials-section::after {
  content: '';
  position: absolute;
  bottom: -50px;
  left: -100px;
  width: 300px;
  height: 300px;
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

.section-label {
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
  margin-bottom: 20px;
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
  max-width: 500px;
  margin: 0 auto;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.testimonial-card {
  background: linear-gradient(135deg, rgba(167, 139, 250, 0.08) 0%, rgba(192, 132, 252, 0.04) 100%);
  border: 1.5px solid rgba(167, 139, 250, 0.2);
  border-radius: 20px;
  padding: 40px 30px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.testimonial-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.5), transparent);
  pointer-events: none;
}

.testimonial-card:hover {
  border-color: rgba(167, 139, 250, 0.4);
  background: linear-gradient(135deg, rgba(167, 139, 250, 0.12) 0%, rgba(192, 132, 252, 0.06) 100%);
  transform: translateY(-12px);
  box-shadow: 0 20px 50px rgba(167, 139, 250, 0.15);
}

.testimonial-shine {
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

.testimonial-card:hover .testimonial-shine {
  top: -30%;
  right: -30%;
}

.testimonial-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
  position: relative;
  z-index: 2;
}

.stars {
  display: flex;
  gap: 4px;
}

.star {
  font-size: 18px;
  display: inline-block;
  animation: starTwinkle 2s ease-in-out infinite;
}

.testimonial-card:nth-child(1) .star:nth-child(1) { animation-delay: 0s; }
.testimonial-card:nth-child(1) .star:nth-child(2) { animation-delay: 0.1s; }
.testimonial-card:nth-child(1) .star:nth-child(3) { animation-delay: 0.2s; }
.testimonial-card:nth-child(1) .star:nth-child(4) { animation-delay: 0.3s; }
.testimonial-card:nth-child(1) .star:nth-child(5) { animation-delay: 0.4s; }

.testimonial-card:nth-child(2) .star:nth-child(1) { animation-delay: 0.1s; }
.testimonial-card:nth-child(2) .star:nth-child(2) { animation-delay: 0.2s; }
.testimonial-card:nth-child(2) .star:nth-child(3) { animation-delay: 0.3s; }
.testimonial-card:nth-child(2) .star:nth-child(4) { animation-delay: 0.4s; }
.testimonial-card:nth-child(2) .star:nth-child(5) { animation-delay: 0.5s; }

.testimonial-card:nth-child(3) .star:nth-child(1) { animation-delay: 0.2s; }
.testimonial-card:nth-child(3) .star:nth-child(2) { animation-delay: 0.3s; }
.testimonial-card:nth-child(3) .star:nth-child(3) { animation-delay: 0.4s; }
.testimonial-card:nth-child(3) .star:nth-child(4) { animation-delay: 0.5s; }
.testimonial-card:nth-child(3) .star:nth-child(5) { animation-delay: 0.6s; }

@keyframes starTwinkle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

.quote {
  font-size: 16px;
  color: #d1d5db;
  line-height: 1.8;
  font-style: italic;
  margin: 0;
  font-weight: 300;
  position: relative;
  padding-left: 24px;
}

.quote::before {
  content: '"';
  position: absolute;
  left: 0;
  top: -8px;
  font-size: 32px;
  color: rgba(167, 139, 250, 0.3);
  font-family: Georgia, serif;
}

.quote::after {
  content: '"';
  position: absolute;
  right: 0;
  bottom: -16px;
  font-size: 32px;
  color: rgba(167, 139, 250, 0.3);
  font-family: Georgia, serif;
}

.author {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(167, 139, 250, 0.15);
  margin-top: 8px;
}

.avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(167, 139, 250, 0.2), rgba(192, 132, 252, 0.1));
  border: 1.5px solid rgba(167, 139, 250, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  flex-shrink: 0;
}

.author-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.author-name {
  font-size: 14px;
  font-weight: 700;
  color: white;
  margin: 0;
  font-family: 'Rajdhani', sans-serif;
}

.author-role {
  font-size: 12px;
  color: #9ca3af;
  margin: 0;
  font-weight: 400;
}

@media (max-width: 1024px) {
  .testimonials-section {
    padding: 80px 30px;
  }

  .testimonials-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  .section-title {
    font-size: 40px;
  }
}

@media (max-width: 640px) {
  .testimonials-section {
    padding: 60px 20px;
  }

  .section-header {
    margin-bottom: 50px;
  }

  .section-title {
    font-size: 32px;
  }

  .testimonials-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .testimonial-card {
    padding: 30px 20px;
  }

  .quote {
    font-size: 15px;
  }

  .star {
    font-size: 16px;
  }
}
</style>
