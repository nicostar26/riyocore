<script setup>
import portrait from '../assets/portfolio/nicole-portrait.png'

defineProps({
  alt: { type: String, default: 'Nicole, founder and developer of Riyocore' },
  variant: { type: String, default: 'portrait' },
})
</script>

<template>
  <img class="founder-portrait" :class="`founder-portrait-${variant}`" :src="portrait" :alt="alt" loading="lazy" decoding="async">
</template>

<style scoped>
.founder-portrait { display: block; width: 100%; aspect-ratio: 4 / 5; border-radius: .9rem; object-fit: cover; object-position: center 34%; }
.founder-portrait-teaser { aspect-ratio: 1 / 1; }
</style>
