<script setup>
import { ref } from 'vue'

const email = ref('')

const handleSubscribe = () => {
  if (email.value && /\S+@\S+\.\S+/.test(email.value)) {
    alert(`Thanks for subscribing with ${email.value}!`)
    email.value = ''
  }
}
</script>

<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-grid">
        <!-- Column 1: Brand Info -->
        <div class="footer-column">
          <h4 class="footer-column-title">VoxStore</h4>
          <p class="footer-logo">VoxStore</p>
          <div class="footer-text">
            <p>Jl. Ngastiharjo, Kasihan</p>
            <p>Bantul, DI Yogyakarta 55165</p>
            <p>Indonesia</p>
          </div>
        </div>

        <!-- Column 2: Links -->
        <div class="footer-column">
          <h4 class="footer-column-title">Quick Links</h4>
          <ul class="footer-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">Shop</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <!-- Column 3: Help -->
        <div class="footer-column">
          <h4 class="footer-column-title">Help & Support</h4>
          <ul class="footer-links">
            <li><a href="#">Payment Options</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Privacy Policies</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>

        <!-- Column 4: Newsletter -->
        <div class="footer-column">
          <h4 class="footer-column-title">Newsletter</h4>
          <p class="footer-newsletter-text">Subscribe to get special offers and latest updates</p>
          <div class="newsletter-form">
            <input 
              v-model="email"
              type="email" 
              placeholder="Your email address"
              @keyup.enter="handleSubscribe"
            >
            <button @click="handleSubscribe" class="btn-subscribe">SUBSCRIBE</button>
          </div>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <div class="footer-divider"></div>
        <p class="footer-copyright">2026 voxstore. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(135deg, #0f0f1e 0%, #1a1625 100%);
  padding: 80px 40px 40px;
  border-top: 1px solid rgba(167, 139, 250, 0.1);
  position: relative;
  overflow: hidden;
}

.footer::before {
  content: '';
  position: absolute;
  top: 0;
  right: -100px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(167, 139, 250, 0.05) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.footer::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: -100px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(192, 132, 252, 0.04) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 50px;
  margin-bottom: 50px;
}

.footer-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-column-title {
  font-size: 16px;
  font-weight: 700;
  color: white;
  margin: 0 0 8px 0;
  font-family: 'Rajdhani', sans-serif;
  letter-spacing: 0.3px;
}

.footer-logo {
  font-size: 20px;
  font-weight: 900;
  background: linear-gradient(135deg, #a78bfa 0%, #c084fc 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 0 12px 0;
  font-family: 'Rajdhani', sans-serif;
}

.footer-text {
  font-size: 13px;
  color: #9ca3af;
  line-height: 1.8;
  font-weight: 300;
}

.footer-text p {
  margin: 0;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-links a {
  font-size: 13px;
  color: #9ca3af;
  text-decoration: none;
  font-weight: 400;
  transition: all 0.3s ease;
  position: relative;
  display: inline-block;
  width: fit-content;
}

.footer-links a::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1.5px;
  background: linear-gradient(90deg, #a78bfa, #c084fc);
  transition: width 0.3s ease;
}

.footer-links a:hover {
  color: #a78bfa;
}

.footer-links a:hover::after {
  width: 100%;
}

.footer-newsletter-text {
  font-size: 13px;
  color: #9ca3af;
  margin: 0 0 12px 0;
  line-height: 1.5;
  font-weight: 300;
}

.newsletter-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.newsletter-form input {
  background: rgba(255, 255, 255, 0.05);
  border: 1.5px solid rgba(167, 139, 250, 0.2);
  border-radius: 8px;
  padding: 12px 14px;
  color: white;
  font-size: 13px;
  transition: all 0.3s ease;
  font-family: inherit;
}

.newsletter-form input::placeholder {
  color: #6b7280;
}

.newsletter-form input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(167, 139, 250, 0.4);
  box-shadow: 0 0 0 3px rgba(167, 139, 250, 0.1);
}

.btn-subscribe {
  background: linear-gradient(135deg, #6b5ca5 0%, #8b5cf6 100%);
  color: white;
  border: none;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 20px rgba(139, 92, 246, 0.3);
}

.btn-subscribe:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(139, 92, 246, 0.4);
}

.btn-subscribe:active {
  transform: translateY(0);
}

.footer-bottom {
  text-align: center;
  padding-top: 30px;
}

.footer-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.2), transparent);
  margin-bottom: 30px;
}

.footer-copyright {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
  font-weight: 400;
  letter-spacing: 0.3px;
}

@media (max-width: 1024px) {
  .footer {
    padding: 60px 30px 30px;
  }

  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }
}

@media (max-width: 640px) {
  .footer {
    padding: 50px 20px 25px;
  }

  .footer-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .footer-column-title {
    font-size: 15px;
  }

  .footer-links {
    gap: 8px;
  }

  .footer-links a {
    font-size: 12px;
  }
}
</style>
