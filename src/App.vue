<script setup>
import Header from './components/Header.vue'
import Hero from './components/Hero.vue'
import TrustSection from './components/TrustSection.vue'
import ProductGrid from './components/ProductGrid.vue'
import Testimonials from './components/Testimonials.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="app">
    <Header />
    <Hero />
    <TrustSection />
    <ProductGrid />
    <Testimonials />
    <Footer />
  </div>
</template>

<style>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
