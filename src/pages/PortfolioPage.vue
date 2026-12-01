<script setup>
import { computed, onMounted } from 'vue'
import PortfolioCard from '../components/PortfolioCard.vue'
import havenDesktop from '../assets/portfolio/haven-desktop.jpg'
import havenMobile from '../assets/portfolio/haven-mobile.jpg'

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
]

const applicationProjects = [
  {
    id: 'applications',
    artClass: 'art-productivity',
    label: 'Concept · Desktop and mobile apps',
    title: 'Desktop and mobile applications',
    summary: 'Thoughtful applications designed to feel useful and intuitive across screens.',
    details: 'Explore a productivity app concept with a desktop dashboard that puts progress in view and a mobile task list that keeps the next step within reach.',
  },
]

const brandingProjects = [
  {
    id: 'branding',
    artClass: 'art-branding',
    label: 'Branding · Visual identity',
    title: 'Brand identity',
    summary: 'Logos, colors, typography, and a distinctive vibe—all brought together into one cohesive brand.',
    details: 'From the first logo sketch to the final color palette and visual direction, each detail works together to make a brand feel unmistakably yours.',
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
    description: 'Explore desktop and mobile application concepts by Riyocore.',
    intro: 'Explore application concepts designed to make everyday tasks feel clearer and easier across devices.',
    projects: applicationProjects,
  },
  branding: {
    title: 'Brand identity',
    description: 'Explore Riyocore brand identity work, including logos, color palettes, and visual direction.',
    intro: 'Explore visual identity work, from logos and color palettes to typography and the overall feel of a brand.',
    projects: brandingProjects,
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
  </main>
</template>

<style scoped>
.portfolio-page .grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 24rem)); }
.portfolio-page h2 { font-size: 1.5rem; }
.portfolio-page > h1 { text-wrap: balance; }
.portfolio-page > .intro { max-width: 45rem; }
</style>
