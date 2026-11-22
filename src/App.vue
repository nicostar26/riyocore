<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import logoUrl from './assets/riyocore-logo.png'
import HeroWaves from './components/HeroWaves.vue'
import { projects } from './projects.js'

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
  <a class="skip" href="#main">Skip to content</a>
  <header ref="siteHeader" class="site-header">
    <div class="wrap header">
      <a class="logo" href="#top" aria-label="Riyocore home"><img class="brand-logo" :src="logoUrl" width="2172" height="724" alt=""></a>
      <nav aria-label="Main navigation"><a href="#top">Home</a><a href="#services">Services</a><a href="#work">Work</a><a href="#about">About</a><a class="outline" href="#contact">Let’s build</a></nav>
    </div>
  </header>
  <main id="main">
    <section class="hero" aria-labelledby="hero-heading">
      <HeroWaves />
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">Creative software studio</p>
          <h1 id="hero-heading">Bold ideas.<br><em>Beautiful</em> execution.</h1>
          <p class="intro">We design and develop websites, apps, and digital experiences that look incredible, work smoothly, and bring your ideas to life.</p>
          <div class="actions"><a class="button" href="#work">See our work</a><a class="outline" href="#contact">Let’s talk</a></div>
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
        <p class="section-intro">Three studio concepts exploring different ways to bring an idea to life.</p>
        <div class="grid portfolio">
          <article v-for="project in projects" :key="project.id">
            <div class="art" :class="project.artClass" aria-hidden="true"></div>
            <div class="card-copy">
              <p class="tag">{{ project.label }}</p>
              <h3>{{ project.title }}</h3>
              <p>{{ project.summary }}</p>
              <details>
                <summary>Explore this concept</summary>
                <p>{{ project.details }}</p>
              </details>
            </div>
          </article>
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
  <footer class="wrap footer">
    <a class="logo" href="#top" aria-label="Riyocore home"><img class="brand-logo" :src="logoUrl" width="2172" height="724" alt=""></a>
    <nav aria-label="Footer navigation"><a href="#services">Services</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
    <a href="mailto:nicostar26@yahoo.com">nicostar26@yahoo.com</a>
  </footer>
</template>
