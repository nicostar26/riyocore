<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import logoUrl from '../assets/riyocore-logo.png'

defineProps({
  homePrefix: { type: String, required: true },
  websitesUrl: { type: String, required: true },
  websitesPage: Boolean,
})

const siteHeader = ref(null)
let headerObserver

function updateHeaderOffset() {
  const height = siteHeader.value.getBoundingClientRect().height
  document.documentElement.style.setProperty('--header-height', `${height}px`)
}

onMounted(() => {
  updateHeaderOffset()
  headerObserver = new ResizeObserver(updateHeaderOffset)
  headerObserver.observe(siteHeader.value)
})

onUnmounted(() => {
  headerObserver?.disconnect()
  document.documentElement.style.removeProperty('--header-height')
})
</script>

<template>
  <header ref="siteHeader" class="site-header">
    <div class="wrap header">
      <a class="logo" :href="homePrefix + '#top'" aria-label="Riyocore home"><img class="brand-logo" :src="logoUrl" width="2172" height="724" alt=""></a>
      <nav aria-label="Main navigation"><a :href="homePrefix + '#top'">Home</a><a :href="homePrefix + '#services'">Services</a><a :href="websitesUrl" :aria-current="websitesPage ? 'page' : undefined">Websites</a><a :href="homePrefix + '#about'">About</a><a class="outline" :href="homePrefix + '#contact'">Let’s build</a></nav>
    </div>
  </header>
</template>
