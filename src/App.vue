<script setup>
import HomePage from './pages/HomePage.vue'
import PortfolioPage from './pages/PortfolioPage.vue'
import AboutPage from './pages/AboutPage.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'

const pageTypes = ['websites', 'apps', 'branding', 'about']
const currentPath = window.location.pathname.split('/').filter(Boolean).at(-1)
const activePortfolio = pageTypes.includes(currentPath) ? currentPath : 'home'
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <SiteHeader :active-portfolio="activePortfolio" />
  <HomePage v-if="activePortfolio === 'home'" />
  <AboutPage v-else-if="activePortfolio === 'about'" />
  <PortfolioPage v-else :type="activePortfolio" />
  <SiteFooter :active-portfolio="activePortfolio" />
</template>

<style src="./assets/style.css"></style>
