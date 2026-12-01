<script setup>
import logoUrl from '../assets/riyocore-logo.png'

defineProps({
  activePortfolio: { type: String, default: 'home' },
})
</script>

<template>
  <footer class="wrap footer">
    <a class="logo" href="/#top" aria-label="Riyocore home"><img class="brand-logo" :src="logoUrl" width="2172" height="724" alt=""></a>
    <nav aria-label="Footer navigation"><a href="/#services">Services</a><a href="/websites/" :aria-current="activePortfolio === 'websites' ? 'page' : undefined">Websites</a><a href="/apps/" :aria-current="activePortfolio === 'apps' ? 'page' : undefined">Apps</a><a href="/branding/" :aria-current="activePortfolio === 'branding' ? 'page' : undefined">Branding</a><a href="/about/" :aria-current="activePortfolio === 'about' ? 'page' : undefined">About</a><a href="/#contact">Contact</a></nav>
    <nav class="footer-socials" aria-label="Social media and email">
      <a href="https://www.facebook.com/riyocore1" aria-label="Riyocore on Facebook (opens in a new tab)"
        target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M14 22v-9h3l.5-3.5H14V7.2c0-1 .3-1.7 1.8-1.7h1.9V2.3c-.3 0-1.5-.3-2.8-.3-2.8 0-4.7 1.7-4.7 4.8v2.7H7V13h3.2v9H14Z"/>
        </svg>
      </a>
      <a href="https://www.instagram.com/riyo_core/" aria-label="Riyocore on Instagram (opens in a new tab)"
        target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.4" cy="6.7" r="1" fill="currentColor" stroke="none"/>
        </svg>
      </a>
      <a href="https://wa.me/19106919309" aria-label="Chat with Riyocore on WhatsApp (opens in a new tab)"
        target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
          <path d="M21 11.7a9 9 0 0 1-13.3 7.9L3 21l1.3-4.6A9 9 0 1 1 21 11.7Z"/>
          <path fill="currentColor" stroke="none" d="M8.5 7.1c-.4 0-.7.2-1 .5-.5.5-.7 1.2-.6 1.9.2 1.4 1.6 3.2 3 4.4 1.2 1 2.7 1.8 3.9 1.9 1 .1 1.9-.4 2.2-1.2l.1-.7-2.7-1.4-.9 1c-1.2-.5-2.5-1.7-3-2.8l.7-.9-1-2.6-.7-.1Z"/>
        </svg>
      </a>
      <a href="mailto:nicostar26@yahoo.com" aria-label="Email Riyocore">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2"/>
          <path d="m4 7 8 6 8-6"/>
        </svg>
      </a>
    </nav>
  </footer>
</template>

<style scoped>
.footer-socials { gap: .55rem; }
.footer-socials a { display: grid; place-items: center; width: 44px; height: 44px; border: 1px solid var(--line); border-radius: .55rem; }
.footer-socials a:hover { border-color: var(--teal); }
.footer-socials svg { width: 1.35rem; height: 1.35rem; }
</style>
