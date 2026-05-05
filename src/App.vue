<script setup>
import { useRouter } from 'vue-router'
import HeaderV2 from './components/HeaderV2.vue'
import Hero from './components/Hero.vue'
import OffersBanner from './components/OffersBanner.vue'
import CategoriesSection from './components/CategoriesSection.vue'
import ProductGridV2 from './components/ProductGridV2.vue'
import Testimonials from './components/Testimonials.vue'
import Footer from './components/Footer.vue'

const router = useRouter()
const isHomePage = () => router.currentRoute.value.path === '/'
</script>

<template>
  <div class="app">
    <HeaderV2 />
    <template v-if="isHomePage()">
      <Hero />
      <OffersBanner />
      <CategoriesSection />
      <ProductGridV2 />
      <Testimonials />
      <Footer />
    </template>
    <template v-else>
      <router-view />
    </template>
  </div>
</template>

<style>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
