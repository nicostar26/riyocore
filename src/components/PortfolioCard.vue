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
  linkText: { type: String, default: 'Explore this concept' },
  heading: { type: String, default: 'h3' },
})
</script>

<template>
  <article class="portfolio-card" :class="{ 'website-card': liveUrl }">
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
          <span aria-hidden="true">▸</span> {{ linkText }}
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

<style scoped>
.portfolio-card { border: 1px solid var(--line); background: var(--panel); border-radius: .65rem; overflow: hidden; }
.website-card { background: radial-gradient(ellipse at 90% 5%, #174044, transparent 75%), var(--panel); }
.card-copy { padding: .85rem 1rem 1rem; }
.card-copy p { margin: .28rem 0 0; }
.card-copy .tag { margin: 0 0 .35rem; color: var(--copper); font: .875rem ui-monospace, monospace; }
.website-card .card-copy { padding: 1.4rem; }
.website-card .button { margin-top: 1rem; }
:global(.work) .portfolio-card, :global(.work) .portfolio-card-content, :global(.work) .card-copy { display: flex; flex-direction: column; }
:global(.work) .portfolio-card-content, :global(.work) .card-copy { flex: 1; }
.portfolio-card-link { text-decoration: none; }
:global(.work) .art { flex: none; }
:global(.work) .card-copy > p:not(.tag) { margin-bottom: .65rem; }
:global(.work) details, :global(.work) .portfolio-card-action { margin-top: auto; }
.portfolio-card-action { display: block; }
.portfolio-card-link:hover .portfolio-card-action { text-decoration: underline; }
.portfolio-card-link:hover h3 { color: var(--teal); }
.portfolio-card-link:focus-visible { outline-offset: -4px; }

.art-real-estate { aspect-ratio: 290 / 154; background-size: 353.10345% 997.40260%; background-position: 8.17439% 43.12590%; }
.art-productivity { aspect-ratio: 286 / 154; background-size: 358.04196% 997.40260%; background-position: 50.67751% 43.12590%; }
.art-restaurant { aspect-ratio: 282 / 154; background-size: 363.12057% 997.40260%; background-position: 92.31806% 43.12590%; }
.art-branding { aspect-ratio: 282 / 154; background-image: linear-gradient(180deg, rgba(9, 15, 19, .02), rgba(9, 15, 19, .12)), url('../assets/portfolio/branding-identity.png'); background-size: cover; background-position: center; }

.website-preview { position: relative; aspect-ratio: 16 / 9; overflow: hidden; border-bottom: 1px solid var(--line); background: radial-gradient(ellipse at 20% 100%, #246163, transparent 65%), radial-gradient(ellipse at 100% 10%, #82502d, transparent 58%), #0a2427; }
.website-preview img { position: absolute; display: block; height: auto; border: 2px solid #546667; background: var(--ink); box-shadow: 0 .5rem 1rem #0009; }
.website-preview-desktop { width: 82%; top: 9%; left: 5%; border-radius: .45rem; }
.website-preview-mobile { width: 24%; right: 5%; bottom: 6%; border-radius: .6rem; }
.cinder-showcase { container-type: inline-size; background: radial-gradient(ellipse at 20% 100%, #246163, transparent 65%), radial-gradient(ellipse at 100% 10%, #82502d, transparent 58%), #0a2427; }
.cinder-desktop-frame, .cinder-phone-frame { position: absolute; overflow: hidden; border: 1.5px solid #9b7859; background: #100d0a; box-shadow: 0 .5rem 1rem #000b; }
.cinder-desktop-frame { left: 4%; top: 8%; width: 82%; height: 84%; border-radius: 1.4cqw; }
.cinder-browser-bar { height: 9%; display: flex; align-items: center; justify-content: center; position: relative; color: #bcb1a6; background: #211b16; font: 2cqw/1 ui-monospace, monospace; }
.cinder-browser-bar > span:first-child { position: absolute; left: 2%; color: #d78547; letter-spacing: .2em; }
.cinder-desktop-screen, .cinder-phone-screen { height: 100%; color: #fff4e7; background-image: linear-gradient(90deg, #0a0705ed 0%, #0a0705b3 48%, #0a070532 100%), url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1100&q=85'); background-size: cover; background-position: center; }
.cinder-desktop-screen { height: 91%; }
.cinder-desktop-nav { height: 17%; padding: 0 5%; display: flex; align-items: center; justify-content: space-between; background: #0d0906c9; font-size: 1.55cqw; letter-spacing: .06em; }
.cinder-desktop-nav strong, .cinder-phone-nav strong { color: #fff4e7; font-family: Georgia, serif; letter-spacing: .24em; }
.cinder-desktop-nav span { color: #e7d8c8; font-size: 1cqw; }
.cinder-desktop-copy { padding: 8% 0 0 7%; }
.cinder-desktop-copy small, .cinder-phone-copy small { color: #dda06a; font-size: 1cqw; letter-spacing: .15em; }
.cinder-desktop-copy h4, .cinder-phone-copy h4 { margin: .4em 0 .65em; color: #fff4e7; font: 500 3.4cqw/.98 Georgia, serif; }
.cinder-desktop-copy em, .cinder-phone-copy em { color: #df8b40; font-style: italic; }
.cinder-preview-button { display: inline-block; padding: .65em 1.1em; color: #fff; border: 1px solid #c56a24; font-size: 1cqw; letter-spacing: .1em; }
.cinder-phone-frame { right: 4.5%; bottom: 5%; width: 23%; height: 81%; padding: 1.4%; border-radius: 5cqw; }
.cinder-phone-screen { position: relative; border-radius: 4cqw; overflow: hidden; }
.cinder-phone-screen::before { content: ''; position: absolute; z-index: 1; top: 0; left: 34%; width: 32%; height: 3.5%; border-radius: 0 0 2cqw 2cqw; background: #100d0a; }
.cinder-phone-nav { height: 17%; padding: 8% 8% 0; display: flex; justify-content: space-between; color: #f3e9df; background: #0d0906b9; font-size: 2.5cqw; }
.cinder-phone-nav strong { font-size: 2.4cqw; }
.cinder-phone-copy { padding: 21% 6% 0; }
.cinder-phone-copy small { font-size: 1.45cqw; }
.cinder-phone-copy h4 { font-size: 3.25cqw; line-height: 1; }
.cinder-phone-copy .cinder-preview-button { font-size: 1.45cqw; padding: .55em .7em; }
</style>
