<script setup>
import { onMounted } from 'vue'
import FounderPortrait from '../components/FounderPortrait.vue'

onMounted(() => {
  document.title = 'About Nicole | Riyocore'
  document.querySelector('meta[name="description"]')?.setAttribute(
    'content',
    'Meet Nicole, the developer and creative mind behind Riyocore. Learn about her experience, approach, and the story behind the name.',
  )
})
</script>

<template>
  <main id="main" class="wrap section about-page">
    <header class="about-page-heading">
      <div>
        <p class="eyebrow">The person behind Riyocore</p>
        <h1>A little about me.</h1>
        <p class="about-page-lead">A creative mind with a technical side.</p>
      </div>
      <FounderPortrait class="founder-portrait-about" alt="Nicole smiling in a deep teal shirt against a softly lit teal and copper background" />
    </header>

    <div class="about-page-grid">
      <article class="about-story">
        <section>
          <h2>Creative thinking, technical experience</h2>
          <p>Hey there! I’m Nicole, the founder, developer, and creative mind behind Riyocore. I bring 10+ years of experience across website development and professional software engineering, giving me a blend of creative design, technical expertise, and practical problem-solving skills. I’ve designed and developed websites for businesses, built applications, and worked with complex software systems. I’ve had the chance to experience both the creative and technical sides of development.</p>
        </section>

        <section>
          <h2>Why I love building things</h2>
          <p>Development is the perfect intersection of creativity and logic. There’s something incredibly satisfying about starting with a blank canvas, bringing an idea to life, figuring out how all the moving pieces fit together, and watching it become something that looks great and serves a purpose. It’s part art, part science, and a whole lot of fun.</p>
        </section>

        <section>
          <h2>A name with a dream behind it</h2>
          <p>The name Riyocore holds a special meaning for me. <em>Riyo</em> (pronounced REE-yo) means “dream” in Somali, and that couldn’t be more fitting. At the core of this business is a dream I’ve carried for years: to build something of my own, doing what I genuinely love, while helping others bring their own dreams to life.</p>
          <blockquote class="riyo-note"><span>RIYO</span><p>Pronounced REE-yo · “Dream” in Somali</p></blockquote>
        </section>

        <section>
          <h2>Making room for new ideas</h2>
          <p>In an ever-changing job market and digital landscape, more people are exploring entrepreneurship, pursuing passion projects, and creating opportunities for themselves. I want to help make those possibilities a little more accessible. Whether you’re launching your first business, growing an established one, or finally bringing an idea you’ve been sitting on for years to life, I’d love to be part of your journey.</p>
        </section>

        <section>
          <h2>We’ll figure it out together</h2>
          <p>I believe the development process should be collaborative, approachable, and even enjoyable. You don’t need to speak tech, have everything figured out, or know exactly where to start. That’s what I’m here for.</p>
          <p>At the end of the day, I’m someone who genuinely loves building things, solving problems, and helping people turn their ideas into something real. That’s what Riyocore is all about.</p>
        </section>
      </article>

      <aside class="about-page-aside">
        <p class="eyebrow">A little more about how I work</p>
        <p>Bring the idea, the rough notes, or just the feeling that something could work better. We’ll talk it through in plain language and find a good place to begin.</p>
        <a class="button" href="/#contact">Let’s talk about your idea</a>
      </aside>
    </div>
  </main>
</template>

<style scoped>
.about-page-heading { display: grid; grid-template-columns: 1fr .85fr; align-items: center; gap: clamp(2rem, 6vw, 5rem); padding-bottom: clamp(2rem, 4vw, 3.5rem); border-bottom: 1px solid #2a4c4e85; }
.about-page-heading h1 { max-width: 10ch; }
.about-page-lead { margin: .8rem 0 0; color: var(--copper); font-size: clamp(1.2rem, 2.4vw, 1.6rem); font-weight: 650; }
.about-page-heading .founder-portrait-about { max-width: 25rem; justify-self: end; }
.about-page-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(16rem, .42fr); align-items: start; gap: clamp(2rem, 6vw, 5rem); padding-top: clamp(2rem, 4vw, 3.5rem); }
.about-story { max-width: 48rem; }
.about-story section + section { margin-top: 2.3rem; }
.about-story h2 { margin-bottom: .65rem; font-size: clamp(1.45rem, 2.5vw, 2rem); }
.about-story p { margin: .6rem 0 0; }
.about-story em { font-style: normal; }
.riyo-note { margin: 1.25rem 0 0; padding: 1.2rem 1.4rem; border: 1px solid var(--line); border-left: 3px solid var(--copper); border-radius: .65rem; background: linear-gradient(120deg, #0c292c, #071b1e); }
.riyo-note span { color: var(--teal); font: 700 1.4rem/1 ui-monospace, monospace; letter-spacing: .12em; }
.riyo-note p { margin: .5rem 0 0; }
.about-page-aside { position: sticky; top: calc(var(--header-height, 0px) + 1rem); padding: 1.4rem; border: 1px solid #427275; border-radius: .85rem; background: radial-gradient(ellipse at 100% 0, #17404480, transparent 72%), #092124b8; }
.about-page-aside > p:not(.eyebrow) { margin: .5rem 0 1.1rem; }
.about-page-aside .button { width: 100%; text-align: center; }
@media (max-width: 800px) { .about-page-heading, .about-page-grid { grid-template-columns: 1fr; } .about-page-heading .founder-portrait-about { max-width: 25rem; justify-self: start; } .about-page-aside { position: static; } }
</style>
