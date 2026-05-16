<script setup>
import NavbarV3 from './components/NavbarV3.vue'
import HeroV2 from './components/HeroV2.vue'
import WhyChooseUs from './components/WhyChooseUs.vue'
import ProductsSection from './components/ProductsSection.vue'
import TestimonialsV2 from './components/TestimonialsV2.vue'
import FooterV2 from './components/FooterV2.vue'
</script>

<template>
  <div class="app">
    <NavbarV3 />
    <HeroV2 />
    <WhyChooseUs />
    <ProductsSection />
    <TestimonialsV2 />
    <FooterV2 />
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body,
#app {
  width: 100%;
  margin: 0;
  padding: 0;
}

.app {
  width: 100%;
  background: #1a1625;
  color: white;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Scrollbar Styling */
::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: #1a1625;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #a78bfa 0%, #c084fc 100%);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, #c084fc 0%, #d5a8ff 100%);
}

/* Selection styling */
::selection {
  background: rgba(167, 139, 250, 0.3);
  color: white;
}

::-moz-selection {
  background: rgba(167, 139, 250, 0.3);
  color: white;
}
</style>
