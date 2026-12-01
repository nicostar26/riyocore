<script setup>
import HeroWaves from '../components/HeroWaves.vue'
import PortfolioCard from '../components/PortfolioCard.vue'

const featuredWork = [
  {
    id: 'websites',
    title: 'Websites',
    label: 'Website portfolio',
    summary: 'Explore the collection and try the live sites.',
    artClass: 'art-real-estate',
    href: '/websites/',
    linkText: 'View website portfolio',
  },
  {
    id: 'apps',
    title: 'Desktop and mobile applications',
    label: 'Concept · Desktop and mobile apps',
    summary: 'Thoughtful applications designed to feel useful and intuitive across screens.',
    artClass: 'art-productivity',
    href: '/apps/',
    linkText: 'View app portfolio',
  },
  {
    id: 'branding',
    title: 'Brand identity',
    label: 'Branding · Visual identity',
    summary: 'Logos, colors, typography, and a distinctive vibe—all brought together into one cohesive brand.',
    artClass: 'art-branding',
    href: '/branding/',
    linkText: 'View branding portfolio',
  },
]
</script>

<template>
  <main id="main">
    <section class="hero" aria-labelledby="hero-heading">
      <HeroWaves />
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">Creative software studio</p>
          <h1 id="hero-heading">Bold ideas.<br><em>Beautiful</em> execution.</h1>
          <p class="intro">We create websites, apps, and brand identities that look great, feel intuitive, and bring your ideas to life.</p>
          <div class="actions"><a class="button" href="#work">See our work</a><a class="outline" href="#contact">Let’s talk</a></div>
        </div>
        <div class="hero-art" aria-hidden="true"></div>
      </div>
    </section>
    <section class="wrap capabilities" aria-label="What we build">
      <div><span class="icon" aria-hidden="true">▣</span><div><h3>Web development</h3><p>Responsive websites that give your brand a place to grow.</p></div></div>
      <div><span class="icon copper" aria-hidden="true">▱</span><div><h3>App development</h3><p>Custom web and mobile apps that solve real problems.</p></div></div>
      <div><span class="icon" aria-hidden="true">◇</span><div><h3>Branding</h3><p>Logos, colors, and visual direction that make your brand feel unmistakably yours.</p></div></div>
    </section>
    <section class="work section" id="work">
      <div class="wrap">
        <p class="eyebrow">Featured work</p>
        <h2>A look at what we build.</h2>
        <p class="section-intro">Browse examples of websites, apps, and brand identity work.</p>
        <div class="grid portfolio">
          <PortfolioCard
            v-for="work in featuredWork"
            :key="work.id"
            :title="work.title"
            :label="work.label"
            :summary="work.summary"
            :art-class="work.artClass"
            :card-href="work.href"
            :link-text="work.linkText"
          />
        </div>
      </div>
    </section>
    <section class="section services" id="services">
      <div class="wrap service-layout">
        <div><p class="eyebrow">Services</p><h2>How we can<br class="desktop"> work together.</h2></div>
        <article><span class="icon" aria-hidden="true">▣</span><h3>Website design &amp; development</h3><p>Custom websites with a clear structure and a layout that works on any screen.</p></article>
        <article><span class="icon copper" aria-hidden="true">⟨/⟩</span><h3>App development</h3><p>Web and mobile apps tailored to the way you work.</p></article>
        <article><span class="icon" aria-hidden="true">◇</span><h3>Brand identity</h3><p>Logos, color palettes, typography, and visual direction that bring your brand together.</p></article>
      </div>
    </section>
    <section class="wrap section about" id="about">
      <div class="founder-art" role="img" aria-label="A laptop and coffee mug on a warmly lit desk"></div>
      <div><p class="eyebrow">Meet the developer</p><h2>Hey, I’m Nicole, the human behind <em>Riyocore.</em></h2><p>I started this studio to bring creative direction and software development together. I like getting into the details of how something works as much as figuring out how it should feel.</p><p>When you work with me, we can talk through the idea in plain language, test what makes sense, and build something you’ll feel good putting your name on.</p></div>
    </section>
    <section class="contact wrap" id="contact">
      <div><h2>Got an idea? Let’s build it.</h2><p>Whether you need a new website, a custom app, or a brand identity, I’d love to hear about it.</p></div>
      <a class="button" href="mailto:nicostar26@yahoo.com?subject=Riyocore%20project%20inquiry">Start a project</a>
    </section>
  </main>
</template>

<style scoped>
.hero-copy .intro { text-wrap: pretty; }
</style>
