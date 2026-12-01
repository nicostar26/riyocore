<script setup>
defineProps({
  title: { type: String, required: true },
  label: { type: String, required: true },
  summary: { type: String, required: true },
  artClass: String,
  preview: Object,
  cardHref: String,
  liveUrl: String,
  details: String,
  heading: { type: String, default: 'h3' },
})
</script>

<template>
  <article :class="{ 'website-card': liveUrl }">
    <component :is="cardHref || liveUrl ? 'a' : 'div'"
      class="portfolio-card-content"
      :class="{ 'portfolio-card-link': cardHref || liveUrl }"
      :href="cardHref || liveUrl"
      :target="liveUrl ? '_blank' : undefined"
      :rel="liveUrl ? 'noopener' : undefined"
      :aria-label="liveUrl ? 'Visit ' + title + ' (opens in a new tab)' : undefined">
      <div v-if="preview" class="website-preview">
        <img class="website-preview-desktop" :src="preview.desktop"
          :alt="title + ' homepage on desktop'" decoding="async">
        <img class="website-preview-mobile" :src="preview.mobile"
          :alt="title + ' homepage on mobile'" decoding="async">
      </div>
      <div v-else-if="artClass === 'art-cinder'" class="website-preview cinder-showcase" aria-hidden="true">
        <div class="cinder-desktop-frame">
          <div class="cinder-browser-bar"><span>● ● ●</span><span>cinder.riyocore.com</span></div>
          <div class="cinder-desktop-screen">
            <div class="cinder-desktop-nav"><strong>CINDER</strong><span>MENU &nbsp; OUR STORY &nbsp; PRIVATE DINING</span></div>
            <div class="cinder-desktop-copy"><small>WOOD-FIRED KITCHEN &amp; BAR</small><h4>An Elevated Dining<br>Experience,<br><em>Forged by Fire.</em></h4><span class="cinder-preview-button">RESERVE A TABLE</span></div>
          </div>
        </div>
        <div class="cinder-phone-frame">
          <div class="cinder-phone-screen">
            <div class="cinder-phone-nav"><strong>CINDER</strong><span>☰</span></div>
            <div class="cinder-phone-copy"><small>WOOD-FIRED KITCHEN</small><h4>An Elevated<br>Dining Experience,<br><em>Forged by Fire.</em></h4><span class="cinder-preview-button">RESERVE</span></div>
          </div>
        </div>
      </div>
      <div v-else-if="artClass" class="art" :class="artClass" aria-hidden="true"></div>
      <div class="card-copy">
        <p class="tag">{{ label }}</p>
        <component :is="heading">{{ title }}</component>
        <p>{{ summary }}</p>
        <span v-if="cardHref" class="portfolio-card-action">
          <span aria-hidden="true">▸</span> Explore this concept
        </span>
        <span v-else-if="liveUrl" class="button">Visit live site (new tab)</span>
        <details v-else-if="details">
          <summary>Explore this concept</summary>
          <p>{{ details }}</p>
        </details>
      </div>
    </component>
  </article>
</template>
