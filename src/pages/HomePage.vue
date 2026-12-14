<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import FounderPortrait from '../components/FounderPortrait.vue'
import HeroWaves from '../components/HeroWaves.vue'
import PortfolioCard from '../components/PortfolioCard.vue'

const techTabs = [
  {
    id: 'websites',
    label: 'Website technologies',
    items: [
      { name: 'Vue.js', mark: 'V', iconClass: 'vue' },
      { name: 'TypeScript', mark: 'TS', iconClass: 'typescript' },
      { name: 'HTML5', mark: '5', iconClass: 'html' },
      { name: 'CSS3', mark: '3', iconClass: 'css' },
      { name: 'JavaScript', mark: 'JS', iconClass: 'javascript' },
      { name: 'React', mark: '⚛', iconClass: 'react' },
      { name: 'Sass', mark: 'S', iconClass: 'sass' },
      { name: 'WordPress', mark: 'W', iconClass: 'wordpress' },
      { name: 'Duda', mark: 'D', iconClass: 'duda' },
      { name: 'Squarespace', mark: 'S', iconClass: 'squarespace' },
    ],
  },
  {
    id: 'apps',
    label: 'App technologies',
    items: [
      { name: 'Vue.js', mark: 'V', iconClass: 'vue' },
      { name: 'TypeScript', mark: 'TS', iconClass: 'typescript' },
      { name: 'JavaScript', mark: 'JS', iconClass: 'javascript' },
      { name: 'React', mark: '⚛', iconClass: 'react' },
      { name: 'Python', mark: 'Py', iconClass: 'python' },
      { name: '.NET', mark: '.NET', iconClass: 'dotnet' },
      { name: 'iOS', mark: 'iOS', iconClass: 'ios' },
      { name: 'Android', mark: 'A', iconClass: 'android' },
      { name: 'Windows', mark: '⊞', iconClass: 'windows' },
      { name: 'macOS', mark: 'M', iconClass: 'macos' },
    ],
  },
  {
    id: 'ai',
    label: 'AI models',
    items: [
      { name: 'ChatGPT', mark: '✳', iconClass: 'chatgpt' },
      { name: 'Gemini', mark: '✦', iconClass: 'gemini' },
    ],
  },
]

const activeTab = ref('websites')
const activeTechTab = computed(() => techTabs.find((tab) => tab.id === activeTab.value))

const developmentSteps = [
  {
    title: 'Discovery',
    description: 'We learn about your goals, audience, and what you want the finished product to accomplish.',
  },
  {
    title: 'Consultation & planning',
    description: 'We talk through the best approach, define the scope, and map out a clear plan for the work.',
  },
  {
    title: 'Wireframing & design',
    description: 'We shape the structure and visual direction before moving into the build.',
  },
  {
    title: 'Development',
    description: 'The approved designs become a responsive, working website, app, or brand experience.',
  },
  {
    title: 'Deployment',
    description: 'We prepare the finished work for launch and make sure everything is ready to go live.',
  },
  {
    title: 'Ongoing maintenance',
    description: 'After launch, we can keep your site or app updated as your needs change and grow.',
  },
]

function handleTabKeydown(event, index) {
  const tabButtons = [...event.currentTarget.parentElement.querySelectorAll('[role="tab"]')]
  let nextIndex = index

  if (event.key === 'ArrowRight') nextIndex = (index + 1) % techTabs.length
  else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + techTabs.length) % techTabs.length
  else if (event.key === 'Home') nextIndex = 0
  else if (event.key === 'End') nextIndex = techTabs.length - 1
  else return

  event.preventDefault()
  activeTab.value = techTabs[nextIndex].id
  tabButtons[nextIndex].focus()
}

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

const home = ref(null)
let reveals

onMounted(() => {
  if (!window.IntersectionObserver) return
  reveals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('revealed')
      reveals.unobserve(entry.target)
    }
  })
  home.value.querySelectorAll('.portfolio-card, .service-copy, .service-includes, .about')
    .forEach(element => reveals.observe(element))
})

onUnmounted(() => reveals?.disconnect())
</script>

<template>
  <main ref="home" id="main">
    <section class="hero" aria-labelledby="hero-heading">
      <HeroWaves />
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">Creative software studio</p>
          <h1 id="hero-heading">Bold ideas.<br><em>Beautiful</em> execution.</h1>
          <p class="intro">We create websites, apps, and brand identities that look great, feel intuitive, and bring your ideas to life.</p>
          <div class="actions"><a class="button" href="#work">See our work</a><a class="outline" href="#contact">Let’s talk</a></div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <svg class="hero-halo" viewBox="0 0 572 306" focusable="false">
            <defs>
              <radialGradient id="halo-shade">
                <stop offset="34%" stop-color="#092124" />
                <stop offset="100%" stop-color="#092124" stop-opacity="0" />
              </radialGradient>
              <radialGradient id="halo-glow">
                <stop stop-color="#ff792e" />
                <stop offset="35%" stop-color="#ff7026" stop-opacity=".34" />
                <stop offset="100%" stop-color="#ff7026" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="halo-rim">
                <stop stop-color="#ff812e" stop-opacity="0" />
                <stop offset="30%" stop-color="#ff913e" />
                <stop offset="50%" stop-color="#fff9d9" />
                <stop offset="70%" stop-color="#ff913e" />
                <stop offset="100%" stop-color="#ff812e" stop-opacity="0" />
              </linearGradient>
            </defs>
            <!-- Dim the fixed highlight in the artwork beneath the moving rim. -->
            <ellipse cx="311" cy="19" rx="82" ry="36" transform="rotate(-18 311 19)" fill="url(#halo-shade)" />
            <path d="M236 62 A168.5 168.5 0 0 1 452 37.15" fill="none" stroke="#ef995c" stroke-opacity=".55" />
            <g class="halo-light">
              <ellipse cx="358" cy="10" rx="72" ry="25" fill="url(#halo-glow)" />
              <path d="M298 19.55 A168.5 168.5 0 0 1 418 19.55" fill="none" stroke="url(#halo-rim)" stroke-width="2" />
            </g>
          </svg>
        </div>
      </div>
    </section>
    <section class="wrap capabilities" aria-label="What we build">
      <div><span class="icon" aria-hidden="true">▣</span><div><h3>Web development</h3><p>Responsive websites that give your brand a place to grow.</p></div></div>
      <div><span class="icon copper" aria-hidden="true">▱</span><div><h3>App development</h3><p>Custom web and mobile apps that solve real problems.</p></div></div>
      <div><span class="icon" aria-hidden="true">◇</span><div><h3>Branding</h3><p>Logos, colors, and visual direction that make your brand feel unmistakably yours.</p></div></div>
    </section>
    <section class="technology-stacks section" aria-labelledby="stacks-heading">
      <div class="wrap">
        <div class="stacks-heading">
          <p class="eyebrow">Tools of the trade</p>
          <h2 id="stacks-heading">The technology behind the work.</h2>
          <p>From website platforms to app frameworks, I choose tools that fit the project and the people using it.</p>
        </div>
        <div class="stack-tabs" role="tablist" aria-label="Technology categories">
          <button
            v-for="(tab, index) in techTabs"
            :id="`stack-tab-${tab.id}`"
            :key="tab.id"
            class="stack-tab"
            :class="{ active: activeTab === tab.id }"
            type="button"
            role="tab"
            :aria-selected="activeTab === tab.id"
            :aria-controls="`stack-panel-${tab.id}`"
            :tabindex="activeTab === tab.id ? 0 : -1"
            @click="activeTab = tab.id"
            @keydown="handleTabKeydown($event, index)"
          >{{ tab.label }}</button>
        </div>
        <div
          :id="`stack-panel-${activeTechTab.id}`"
          class="stack-panel"
          role="tabpanel"
          :aria-labelledby="`stack-tab-${activeTechTab.id}`"
          tabindex="0"
        >
          <ul class="stack-list">
            <li v-for="tool in activeTechTab.items" :key="tool.name" class="stack-item">
              <span class="stack-mark" :class="tool.iconClass" aria-hidden="true">{{ tool.mark }}</span>
              <span>{{ tool.name }}</span>
            </li>
          </ul>
        </div>
      </div>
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
    <section class="service-detail" id="services" aria-labelledby="websites-service-heading">
      <div class="wrap service-detail-layout">
        <div class="service-copy">
          <p class="eyebrow">01 / Websites</p>
          <h2 id="websites-service-heading">Give your business a home online.</h2>
          <p>For many people, your website is the first hello. If you don’t have one yet—or your current site feels dated, confusing, or no longer sounds like your business—we can make that first impression feel like you.</p>
          <p>Together, we’ll shape clear pages around what your customers need to know, make everything work beautifully on mobile, and build in thoughtful SEO foundations so search engines can understand your content.</p>
          <div class="service-actions"><a class="service-text-link" href="/websites/">Explore website work <span aria-hidden="true">↗</span></a><a class="service-text-link secondary" href="#contact">Talk about a website</a></div>
        </div>
        <aside class="service-includes">
          <p class="service-aside-label">A website can help you</p>
          <ul>
            <li>Show up with a polished, credible first impression</li>
            <li>Help visitors understand what you do and what to do next</li>
            <li>Reach people searching for the services you offer</li>
            <li>Grow with your business instead of holding it back</li>
          </ul>
        </aside>
      </div>
    </section>
    <section class="service-detail service-detail-reverse" aria-labelledby="apps-service-heading">
      <div class="wrap service-detail-layout">
        <div class="service-copy">
          <p class="eyebrow">02 / Apps</p>
          <h2 id="apps-service-heading">Make the busywork a little less busy.</h2>
          <p>When a process sprawls across spreadsheets, inboxes, and repeated steps, it may be time for a tool that fits the way your business actually works. I build custom apps around the real workflow—not a one-size-fits-all idea of it.</p>
          <p>We’ll sort out what’s slowing things down, decide which features will make a difference, then turn that into a clear, useful web or mobile app your team can grow into.</p>
          <div class="service-actions"><a class="service-text-link" href="/apps/">Explore app work <span aria-hidden="true">↗</span></a><a class="service-text-link secondary" href="#contact">Talk about an app</a></div>
        </div>
        <aside class="service-includes">
          <p class="service-aside-label">Built around your work</p>
          <ul>
            <li>Map the steps your team takes today</li>
            <li>Focus on the features that solve real friction</li>
            <li>Bring important tasks into a straightforward flow</li>
            <li>Choose a web or mobile experience that fits the people using it</li>
          </ul>
        </aside>
      </div>
    </section>
    <section class="service-detail" aria-labelledby="branding-service-heading">
      <div class="wrap service-detail-layout">
        <div class="service-copy">
          <p class="eyebrow">03 / Brand identity</p>
          <h2>Look like the business you’re becoming.</h2>
          <p>A thoughtful brand helps people recognize you, remember you, and feel confident they’re in the right place. Whether you’re starting fresh or ready for a more polished, consistent look, we can bring the pieces together.</p>
          <p>We’ll find a visual direction that feels true to your business, then build a set of brand essentials you can carry across your website, social profiles, and the places customers meet you.</p>
          <div class="service-actions"><a class="service-text-link" href="/branding/">Explore brand identity work <span aria-hidden="true">↗</span></a><a class="service-text-link secondary" href="#contact">Talk about branding</a></div>
        </div>
        <aside class="service-includes">
          <p class="service-aside-label">Bring your look together</p>
          <ul>
            <li>A logo that feels at home on screen and in print</li>
            <li>A color palette with personality and purpose</li>
            <li>Typography and visual details that feel like you</li>
            <li>A consistent look customers can recognize and trust</li>
          </ul>
        </aside>
      </div>
    </section>
    <section class="section process" aria-labelledby="process-heading">
      <div class="wrap">
        <div class="process-heading">
          <p class="eyebrow">From first conversation to launch</p>
          <h2 id="process-heading">The development process.</h2>
          <p>A clear, collaborative path from the first idea to a finished experience—and support as it grows.</p>
        </div>
        <ol class="process-grid">
          <li v-for="(step, index) in developmentSteps" :key="step.title" class="process-card">
            <span class="process-number" :class="{ copper: index % 2 === 1 }">{{ String(index + 1).padStart(2, '0') }}</span>
            <div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
    <section class="wrap section about" id="about-preview">
      <FounderPortrait class="founder-portrait-home" variant="teaser" alt="Nicole smiling in a deep teal shirt against a softly lit teal and copper background" />
      <div><p class="eyebrow">Meet the developer</p><h2>Hey, I’m Nicole, the human behind <em>Riyocore.</em></h2><p>My background in website development and software engineering lets me bring creative thinking and technical problem-solving to the same table. I love helping people turn an idea into something real, useful, and unmistakably theirs.</p><a class="service-text-link" href="/about/">Read a little more about me <span aria-hidden="true">↗</span></a></div>
    </section>
    <section class="contact wrap" id="contact">
      <div><h2>Got an idea? Let’s build it.</h2><p>Whether you need a new website, a custom app, or a brand identity, I’d love to hear about it.</p></div>
      <a class="button" href="mailto:nicostar26@yahoo.com?subject=Riyocore%20project%20inquiry">Start a project</a>
    </section>
  </main>
</template>

<style scoped>
.hero-halo { display: block; width: 100%; }
.halo-light { transform-origin: 358px 177px; animation: trace-halo 8s ease-in-out infinite alternate; }
@keyframes trace-halo {
  from { transform: rotate(-29deg); }
  to { transform: rotate(26deg); }
}
@media (prefers-reduced-motion: reduce) {
  .hero-halo { display: none; }
}

@media (prefers-reduced-motion: no-preference) {
  .revealed { animation: reveal 650ms ease-out backwards; }
  .revealed:focus-within { animation: none; }
  .portfolio-card { --offset-y: 16px; }

  @keyframes reveal {
    from { opacity: 0; translate: var(--offset-x, 0) var(--offset-y, 0); }
  }
}

@media (min-width: 701px) {
  .portfolio-card:nth-child(2) { animation-delay: 100ms; }
  .portfolio-card:nth-child(3) { animation-delay: 200ms; }
  .service-copy, .service-detail-reverse .service-includes { --offset-x: -24px; }
  .service-includes, .service-detail-reverse .service-copy { --offset-x: 24px; }
}

@media (max-width: 700px) {
  .service-copy, .service-includes { --offset-y: 12px; }
}

.hero-copy .intro { text-wrap: pretty; }
.about .founder-portrait-home { max-width: 24rem; justify-self: center; }
.technology-stacks { border-top: 1px solid #2a4c4e85; }
.stacks-heading { max-width: 48rem; margin: 0 0 1.5rem; text-align: left; }
.stacks-heading h2 { font-size: clamp(1.8rem, 3.1vw, 2.65rem); }
.stacks-heading > p:last-child { margin: .6rem 0 0; }
.stack-tabs { display: flex; justify-content: flex-start; gap: .65rem; flex-wrap: wrap; margin-bottom: 1.5rem; }
.stack-tab { padding: .65rem 1rem; border: 1px solid var(--line); border-radius: 999px; background: transparent; color: var(--muted); cursor: pointer; font: inherit; font-weight: 650; transition: color .18s ease, background .18s ease, border-color .18s ease; }
.stack-tab:hover, .stack-tab:focus-visible { border-color: var(--teal); color: var(--text); }
.stack-tab.active { border-color: var(--copper); background: var(--copper); color: #24160d; }
.stack-panel { min-height: 12rem; }
.stack-panel:focus-visible { outline: 2px solid var(--teal); outline-offset: 4px; }
.stack-list { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .8rem; margin: 0; padding: 0; list-style: none; }
.stack-item { display: flex; align-items: center; gap: .8rem; min-height: 4.5rem; padding: .8rem; border: 1px solid var(--line); border-radius: .7rem; background: linear-gradient(145deg, #0c292c, #071b1e); color: var(--text); font-weight: 650; }
.stack-mark { display: grid; place-items: center; width: 2.7rem; height: 2.7rem; flex: none; border: 1px solid currentColor; border-radius: .65rem; background: #041416; font: 750 1rem/1 ui-monospace, monospace; letter-spacing: -.06em; }
.stack-mark.vue { color: #42b883; }
.stack-mark.typescript { color: #3178c6; }
.stack-mark.html { color: #e34f26; }
.stack-mark.css { color: #1572b6; }
.stack-mark.javascript { color: #f7df1e; background: #252516; }
.stack-mark.react { color: #61dafb; font-size: 1.8rem; }
.stack-mark.sass { color: #cc6699; font-family: Georgia, serif; font-size: 1.6rem; font-style: italic; }
.stack-mark.wordpress { color: #21759b; border-radius: 50%; font-family: Georgia, serif; font-size: 1.5rem; }
.stack-mark.duda { color: #78f5ef; }
.stack-mark.squarespace { color: #fff; font-family: Georgia, serif; font-size: 1.5rem; }
.stack-mark.python { color: #ffd43b; }
.stack-mark.dotnet { color: #a179dc; font-size: .72rem; letter-spacing: -.08em; }
.stack-mark.ios, .stack-mark.macos { color: #d9e8ef; font-family: system-ui, sans-serif; }
.stack-mark.android { color: #a4c639; }
.stack-mark.windows { color: #00a4ef; font-size: 1.8rem; }
.stack-mark.chatgpt { color: #74aa9c; font-size: 1.8rem; }
.stack-mark.gemini { color: #9aaaf9; font-size: 1.8rem; }
@media (max-width: 920px) { .stack-list { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
@media (max-width: 700px) { .stack-list { grid-template-columns: repeat(2, minmax(0, 1fr)); } .stack-tab { padding: .6rem .8rem; font-size: .9rem; } }
.process { border-top: 1px solid #2a4c4e85; }
.process-heading { max-width: 45rem; margin-bottom: 1.4rem; }
.process-heading h2 { font-size: clamp(1.8rem, 3.1vw, 2.65rem); }
.process-heading > p:last-child { margin: .6rem 0 0; }
.process-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin: 0; padding: 0; list-style: none; counter-reset: process-step; }
.process-card { display: grid; grid-template-columns: auto 1fr; align-items: start; gap: 1rem; min-height: 9rem; padding: 1.15rem; border: 1px solid var(--line); border-radius: .75rem; background: linear-gradient(145deg, #0c292c, #071b1e); }
.process-number { display: grid; place-items: center; width: 2.8rem; height: 2.8rem; border: 1px solid var(--teal); border-radius: .7rem; color: var(--teal); font: 700 .9rem/1 ui-monospace, monospace; }
.process-number.copper { border-color: var(--copper); color: var(--copper); }
.process-card h3 { margin-top: .1rem; }
.process-card p { margin: .5rem 0 0; }
@media (max-width: 920px) { .process-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 700px) { .process-grid { grid-template-columns: 1fr; } .process-card { min-height: auto; } }
.service-detail { position: relative; overflow: hidden; padding-block: var(--section-space); border-top: 1px solid #2a4c4e85; }
.service-detail-reverse { background: linear-gradient(110deg, #092124a8, transparent 72%); }
.service-detail-layout { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(17rem, .75fr); align-items: center; gap: clamp(2rem, 7vw, 6rem); }
.service-detail-reverse .service-detail-layout { grid-template-columns: minmax(17rem, .75fr) minmax(0, 1.25fr); }
.service-detail-reverse .service-copy { order: 2; }
.service-detail-reverse .service-includes { order: 1; }
.service-copy { max-width: 47rem; }
.service-copy h2 { max-width: 14ch; font-size: clamp(2rem, 3.5vw, 3.15rem); }
.service-copy > p:not(.eyebrow) { max-width: 42rem; margin: .9rem 0 0; font-size: 1.05rem; }
.service-actions { display: flex; flex-wrap: wrap; gap: 1.25rem; margin-top: 1.5rem; }
.service-text-link { display: inline-flex; align-items: center; gap: .5rem; color: var(--teal); font-weight: 700; text-decoration: none; }
.service-text-link:hover { color: var(--copper); }
.service-text-link.secondary { color: var(--muted); font-weight: 600; }
.service-text-link.secondary:hover { color: var(--teal); }
.service-includes { padding: 1.45rem 1.55rem; border: 1px solid var(--line); border-radius: .85rem; background: radial-gradient(ellipse at 100% 0, #17404480, transparent 72%), #092124b8; }
.service-aside-label { margin: 0; color: var(--copper); font: 700 .82rem/1.5 ui-monospace, monospace; letter-spacing: .12em; text-transform: uppercase; }
.service-includes ul { display: grid; gap: .8rem; margin: 1rem 0 0; padding: 0; list-style: none; }
.service-includes li { position: relative; padding-left: 1.35rem; color: var(--muted); }
.service-includes li::before { content: '↗'; position: absolute; left: 0; color: var(--teal); }
@media (max-width: 700px) { .service-detail-layout, .service-detail-reverse .service-detail-layout { grid-template-columns: 1fr; gap: 1.4rem; } .service-detail-reverse .service-copy, .service-detail-reverse .service-includes { order: initial; } }
</style>
