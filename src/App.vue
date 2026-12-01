<script setup>
import HeroWaves from './components/HeroWaves.vue'
import PortfolioCard from './components/PortfolioCard.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import { projects, websiteProjects } from './projects.js'

const props = defineProps({
  websitesPage: Boolean,
})

const homePrefix = props.websitesPage ? '../' : ''
const websitesUrl = props.websitesPage ? './' : './websites/'
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <SiteHeader :home-prefix="homePrefix" :websites-url="websitesUrl" :websites-page="websitesPage" />
  <main v-if="websitesPage" id="main" class="wrap section websites-page">
    <p class="eyebrow">Portfolio</p>
    <h1>Websites</h1>
    <p class="intro">Explore Riyocore’s website projects. Open a live site to look around and try it for yourself.</p>
    <div class="grid portfolio">
      <PortfolioCard
        v-for="project in websiteProjects"
        :key="project.id"
        :title="project.title"
        :label="project.label"
        :summary="project.summary"
        :preview="project.preview"
        :art-class="project.artClass"
        :live-url="project.url"
        heading="h2"
      />
    </div>
  </main>
  <main v-else id="main">
    <section class="hero" aria-labelledby="hero-heading">
      <HeroWaves />
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">Creative software studio</p>
          <h1 id="hero-heading">Bold ideas.<br><em>Beautiful</em> execution.</h1>
          <p class="intro">We design and develop websites, apps, and digital experiences that look incredible, work smoothly, and bring your ideas to life.</p>
          <div class="actions"><a class="button" :href="homePrefix + '#work'">See our work</a><a class="outline" :href="homePrefix + '#contact'">Let’s talk</a></div>
        </div>
        <div class="hero-art" aria-hidden="true"></div>
      </div>
    </section>
    <section class="wrap capabilities" aria-label="What we build">
      <div><span class="icon" aria-hidden="true">▣</span><div><h3>Web development</h3><p>Responsive websites that give your brand a place to grow.</p></div></div>
      <div><span class="icon copper" aria-hidden="true">▱</span><div><h3>App development</h3><p>Custom web and mobile apps that solve real problems.</p></div></div>
      <div><span class="icon" aria-hidden="true">◇</span><div><h3>Digital products</h3><p>Original apps and tools built around the people who use them.</p></div></div>
    </section>
    <section class="work section" id="work">
      <div class="wrap">
        <p class="eyebrow">Featured work</p>
        <h2>A look at what we build.</h2>
        <p class="section-intro">Browse our website portfolio and explore two studio concepts.</p>
        <div class="grid portfolio">
          <PortfolioCard
            title="Websites"
            label="Website portfolio"
            summary="Explore the collection and try the live sites."
            art-class="art-real-estate"
            :card-href="websitesUrl"
          />
          <PortfolioCard
            v-for="project in projects"
            :key="project.id"
            :title="project.title"
            :label="project.label"
            :summary="project.summary"
            :art-class="project.artClass"
            :details="project.details"
          />
        </div>
      </div>
    </section>
    <section class="section services" id="services">
      <div class="wrap service-layout">
        <div><p class="eyebrow">Services</p><h2>How we can<br class="desktop"> work together.</h2></div>
        <article><span class="icon" aria-hidden="true">▣</span><h3>Web development</h3><p>Custom websites with a clear structure and a layout that works on any screen.</p></article>
        <article><span class="icon copper" aria-hidden="true">⟨/⟩</span><h3>App development</h3><p>Web and mobile apps tailored to the way you work.</p></article>
        <article><span class="icon" aria-hidden="true">◇</span><h3>Digital products</h3><p>Prototypes and tools that turn a good idea into something people can try.</p></article>
        <article><span class="icon copper" aria-hidden="true">⚒</span><h3>Ongoing support</h3><p>Updates and improvements as your site or app grows.</p></article>
      </div>
    </section>
    <section class="wrap section about" id="about">
      <div class="founder-art" role="img" aria-label="A laptop and coffee mug on a warmly lit desk"></div>
      <div><p class="eyebrow">Meet the developer</p><h2>Hey, I’m Nicole, the human behind <em>Riyocore.</em></h2><p>I started this studio to bring creative direction and software development together. I like getting into the details of how something works as much as figuring out how it should feel.</p><p>When you work with me, we can talk through the idea in plain language, test what makes sense, and build something you’ll feel good putting your name on.</p></div>
    </section>
    <section class="contact wrap" id="contact">
      <div><h2>Got an idea? Let’s build it.</h2><p>Whether you need a new website, a custom app, or help bringing a digital product to life, I’d love to hear about it.</p></div>
      <a class="button" href="mailto:nicostar26@yahoo.com?subject=Riyocore%20project%20inquiry">Start a project</a>
    </section>
  </main>
  <SiteFooter :home-prefix="homePrefix" :websites-url="websitesUrl" :websites-page="websitesPage" />
</template>
