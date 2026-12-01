<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import logoUrl from '../assets/riyocore-logo.png'

defineProps({
  activePortfolio: { type: String, default: 'home' },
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
      <a class="logo" href="/#top" aria-label="Riyocore home"><img class="brand-logo" :src="logoUrl" width="2172" height="724" alt=""></a>
      <nav aria-label="Main navigation">
        <a href="/#top">Home</a>
        <a href="/#services">Services</a>
        <details class="nav-dropdown">
          <summary :class="{ 'portfolio-current': ['websites', 'apps', 'branding'].includes(activePortfolio) }">Portfolios <span class="dropdown-caret" aria-hidden="true">⌄</span></summary>
          <div class="portfolio-menu">
            <a href="/websites/" :aria-current="activePortfolio === 'websites' ? 'page' : undefined">Websites</a>
            <a href="/apps/" :aria-current="activePortfolio === 'apps' ? 'page' : undefined">Apps</a>
            <a href="/branding/" :aria-current="activePortfolio === 'branding' ? 'page' : undefined">Brand identity</a>
          </div>
        </details>
        <a href="/about/" :aria-current="activePortfolio === 'about' ? 'page' : undefined">About</a>
        <a class="outline" href="/#contact">Let’s build</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.nav-dropdown { position: relative; margin: 0; border: 0; }
.nav-dropdown > summary { display: flex; align-items: center; gap: .35rem; min-height: 1.5rem; margin: 0; padding: 0; border: 0; color: var(--text); cursor: pointer; list-style: none; font-size: .95rem; font-weight: 600; line-height: 1.5; }
.nav-dropdown > summary::-webkit-details-marker { display: none; }
.nav-dropdown > summary::marker { content: ""; }
.nav-dropdown[open] > summary, .nav-dropdown > summary:hover, .nav-dropdown > summary:focus-visible, .nav-dropdown > summary.portfolio-current { color: var(--teal); }
.dropdown-caret { color: var(--copper); font-size: 1.05rem; line-height: 1; }
.portfolio-menu { position: absolute; top: 100%; left: -.85rem; z-index: 6; display: none; min-width: 12rem; padding: .4rem; border: 1px solid var(--line); border-radius: .65rem; background: #092124f5; box-shadow: 0 .8rem 1.8rem #0008; }
.nav-dropdown:hover .portfolio-menu, .nav-dropdown[open] .portfolio-menu { display: grid; }
.portfolio-menu a { padding: .65rem .8rem; border-radius: .4rem; }
.portfolio-menu a:hover, .portfolio-menu a[aria-current="page"] { color: var(--teal); background: #78f5ef12; }
</style>
