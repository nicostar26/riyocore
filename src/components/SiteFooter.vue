<script setup>
import logoUrl from '../assets/riyocore-logo.png'

defineProps({
  homePrefix: { type: String, required: true },
  websitesUrl: { type: String, required: true },
  websitesPage: Boolean,
})
</script>

<template>
  <footer class="wrap footer">
    <a class="logo" :href="homePrefix + '#top'" aria-label="Riyocore home"><img class="brand-logo" :src="logoUrl" width="2172" height="724" alt=""></a>
    <nav aria-label="Footer navigation"><a :href="homePrefix + '#services'">Services</a><a :href="websitesUrl" :aria-current="websitesPage ? 'page' : undefined">Websites</a><a :href="homePrefix + '#about'">About</a><a :href="homePrefix + '#contact'">Contact</a></nav>
    <a href="mailto:nicostar26@yahoo.com">nicostar26@yahoo.com</a>
  </footer>
</template>
