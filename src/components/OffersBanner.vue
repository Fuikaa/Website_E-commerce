<script setup>
import { ref } from 'vue'

const timeLeft = ref({
  hours: 12,
  minutes: 45,
  seconds: 30
})

// Update timer
setInterval(() => {
  if (timeLeft.value.seconds > 0) {
    timeLeft.value.seconds--
  } else if (timeLeft.value.minutes > 0) {
    timeLeft.value.minutes--
    timeLeft.value.seconds = 59
  } else if (timeLeft.value.hours > 0) {
    timeLeft.value.hours--
    timeLeft.value.minutes = 59
    timeLeft.value.seconds = 59
  }
}, 1000)
</script>

<template>
  <section class="offers-banner">
    <div class="offers-container">
      <div class="offer-card premium">
        <div class="offer-icon">🎁</div>
        <h3>Flash Sale</h3>
        <p class="discount">Up to 50% OFF</p>
        <div class="countdown">
          <div class="time-unit">
            <span class="time">{{ String(timeLeft.hours).padStart(2, '0') }}</span>
            <span class="label">Hours</span>
          </div>
          <span class="separator">:</span>
          <div class="time-unit">
            <span class="time">{{ String(timeLeft.minutes).padStart(2, '0') }}</span>
            <span class="label">Mins</span>
          </div>
          <span class="separator">:</span>
          <div class="time-unit">
            <span class="time">{{ String(timeLeft.seconds).padStart(2, '0') }}</span>
            <span class="label">Secs</span>
          </div>
        </div>
        <button class="cta-btn">Shop Now</button>
      </div>

      <div class="offer-card secondary">
        <div class="offer-icon">⭐</div>
        <h3>Free Shipping</h3>
        <p class="discount">On orders over $99</p>
        <p class="description">No code needed. Automatically applied.</p>
        <button class="cta-btn">View Products</button>
      </div>

      <div class="offer-card secondary">
        <div class="offer-icon">💎</div>
        <h3>VIP Rewards</h3>
        <p class="discount">Earn Points</p>
        <p class="description">1 point = $0.01 rebate</p>
        <button class="cta-btn">Learn More</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.offers-banner {
  background: linear-gradient(135deg, #1a0d2e 0%, #2a1a45 100%);
  padding: var(--spacing-2xl) 0;
  position: relative;
  overflow: hidden;
}

.offers-banner::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 50%, rgba(0, 212, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255, 0, 110, 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.offers-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--spacing-xl);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-xl);
  position: relative;
  z-index: 1;
}

.offer-card {
  padding: var(--spacing-2xl);
  border-radius: var(--radius-lg);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 212, 255, 0.2);
  transition: all var(--transition-normal);
  text-align: center;
  color: white;
}

.offer-card.premium {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.15) 0%, rgba(107, 91, 149, 0.15) 100%);
  border: 2px solid rgba(0, 212, 255, 0.4);
  grid-column: 1;
  transform: scale(1);
}

.offer-card.premium:hover {
  border-color: rgba(0, 212, 255, 0.8);
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.25) 0%, rgba(107, 91, 149, 0.25) 100%);
  box-shadow: 0 20px 50px rgba(0, 212, 255, 0.3);
}

.offer-card.secondary {
  background: rgba(107, 91, 149, 0.1);
  border: 1px solid rgba(0, 212, 255, 0.15);
}

.offer-card.secondary:hover {
  background: rgba(107, 91, 149, 0.2);
  border-color: rgba(0, 212, 255, 0.3);
  transform: translateY(-5px);
}

.offer-icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-lg);
  animation: bounce 2s ease-in-out infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.offer-card h3 {
  font-size: 1.5rem;
  margin-bottom: var(--spacing-md);
  color: white;
}

.discount {
  font-size: 1.8rem;
  font-weight: 800;
  background: linear-gradient(135deg, #00d4ff 0%, #ff006e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: var(--spacing-lg);
}

.description {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: var(--spacing-lg);
}

.countdown {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-xl);
  background: rgba(255, 255, 255, 0.08);
  padding: var(--spacing-lg);
  border-radius: 12px;
  border: 1.5px solid rgba(0, 212, 255, 0.2);
  backdrop-filter: blur(10px);
}

.time-unit {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.time {
  font-size: 1.8rem;
  font-weight: 800;
  color: #00d4ff;
}

.label {
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 2px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.separator {
  color: #00d4ff;
  font-weight: 700;
}

.cta-btn {
  background: linear-gradient(135deg, #00d4ff 0%, #0099ff 100%);
  color: #1a0d2e;
  border: none;
  padding: 12px var(--spacing-xl);
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: all var(--transition-normal);
  width: 100%;
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 8px 24px rgba(0, 212, 255, 0.3);
}

.cta-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 36px rgba(0, 212, 255, 0.45);
}

.cta-btn:active {
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .offers-container {
    grid-template-columns: 1fr;
  }

  .offer-card.premium {
    grid-column: auto;
  }

  .offer-card {
    padding: var(--spacing-xl);
  }

  .offer-icon {
    font-size: 2.5rem;
  }

  .offer-card h3 {
    font-size: 1.2rem;
  }

  .discount {
    font-size: 1.5rem;
  }
}
</style>
