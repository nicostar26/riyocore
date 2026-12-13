<script setup>
import { computed, onMounted } from 'vue'
import PortfolioCard from '../components/PortfolioCard.vue'
import havenDesktop from '../assets/portfolio/haven-desktop.jpg'
import havenMobile from '../assets/portfolio/haven-mobile.jpg'
import hartwellDesktop from '../assets/portfolio/hartwell-desktop.jpg'
import hartwellMobile from '../assets/portfolio/hartwell-mobile.jpg'
import sundayTheoryDesktop from '../assets/portfolio/sunday-theory-desktop.jpg'
import sundayTheoryMobile from '../assets/portfolio/sunday-theory-mobile.jpg'

const props = defineProps({
  type: { type: String, required: true },
})

const websiteProjects = [
  {
    id: 'cinder',
    label: 'Live demo · Restaurant website',
    title: 'Cinder',
    summary: 'An upscale wood-fired kitchen and bar with seasonal menus, private dining, and a warm ember-lit atmosphere.',
    url: 'https://cinder.riyocore.com/',
    artClass: 'art-cinder',
  },
  {
    id: 'haven',
    label: 'Live demo · Website',
    title: 'Haven & Timber',
    summary: 'A luxury real estate demo for exploring distinctive homes and destinations.',
    url: 'https://haven.riyocore.com/',
    preview: { desktop: havenDesktop, mobile: havenMobile },
  },
  {
    id: 'hartwell',
    label: 'Live demo · Website',
    title: 'Hartwell Remodeling',
    summary: 'Homeowners can browse renovation projects, explore remodeling services, and request an estimate.',
    url: 'https://hartwell.riyocore.com/',
    preview: { desktop: hartwellDesktop, mobile: hartwellMobile },
  },
  {
    id: 'sunday-theory',
    label: 'Live demo · Website',
    title: 'Sunday Theory',
    summary: 'A lifestyle boutique where shoppers can explore seasonal collections of apparel, accessories, and home goods.',
    url: 'https://sunday-theory.riyocore.com/',
    preview: { desktop: sundayTheoryDesktop, mobile: sundayTheoryMobile },
  },
]

const portfolios = {
  websites: {
    title: 'Websites',
    description: 'Explore live website projects built by Riyocore.',
    intro: 'Explore Riyocore’s website projects. Open a live site to look around and try it for yourself.',
    projects: websiteProjects,
  },
  apps: {
    title: 'Desktop and mobile applications',
    description: 'Riyocore’s desktop and mobile application portfolio is coming soon.',
    comingSoon: true,
  },
  branding: {
    title: 'Brand identity',
    description: 'Riyocore’s brand identity portfolio is coming soon.',
    comingSoon: true,
  },
}

const portfolio = computed(() => portfolios[props.type])

onMounted(() => {
  document.title = `${portfolio.value.title} | Riyocore Portfolio`
  document.querySelector('meta[name="description"]')?.setAttribute('content', portfolio.value.description)
})
</script>

<template>
  <main id="main" class="wrap section portfolio-page">
    <p class="eyebrow">Portfolio</p>
    <h1>{{ portfolio.title }}</h1>
    <template v-if="portfolio.comingSoon">
      <section class="coming-soon" aria-labelledby="coming-soon-title">
        <div class="coming-soon-content">
          <span class="coming-soon-mark" aria-hidden="true">✦</span>
          <p class="eyebrow">A new collection is on its way</p>
          <h2 id="coming-soon-title">Coming soon</h2>
          <p>I’m putting this portfolio together now. Check back soon to see what we create.</p>
        </div>
      </section>
    </template>
    <template v-else>
      <p class="intro">{{ portfolio.intro }}</p>
      <div class="grid portfolio">
      <PortfolioCard
        v-for="project in portfolio.projects"
        :key="project.id"
        :title="project.title"
        :label="project.label"
        :summary="project.summary"
        :preview="project.preview"
        :art-class="project.artClass"
        :live-url="project.url"
        :details="project.details"
        heading="h2"
      />
      </div>
    </template>
  </main>
</template>

<style scoped>
.portfolio-page .grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 24rem)); }
.portfolio-page h2 { font-size: 1.5rem; }
.portfolio-page > h1 { text-wrap: balance; }
.portfolio-page > .intro { max-width: 45rem; }
.coming-soon { display: grid; min-height: 22rem; place-items: center; margin-top: 1.5rem; padding: 2rem; overflow: hidden; border: 1px solid var(--line); border-radius: .85rem; background: radial-gradient(ellipse at 50% 0, #174044b8, transparent 68%), linear-gradient(145deg, #0c292c, #071b1e); }
.coming-soon-content { max-width: 35rem; text-align: center; }
.coming-soon-mark { display: grid; width: 3.25rem; height: 3.25rem; margin: 0 auto 1.2rem; place-items: center; border: 1px solid var(--copper); border-radius: 50%; color: var(--copper); font-size: 1.5rem; }
.coming-soon-content .eyebrow { justify-content: center; }
.coming-soon-content .eyebrow::after { display: none; }
.coming-soon-content h2 { margin: 0; font-size: clamp(2rem, 4vw, 3rem); }
.coming-soon-content > p:last-child { max-width: 30rem; margin: .75rem auto 0; color: var(--muted); }
</style>
