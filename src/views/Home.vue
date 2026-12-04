<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import OrbCanvas from '../components/OrbCanvas.vue'
import SiteFooter from '../components/SiteFooter.vue'
import SiteNav from '../components/SiteNav.vue'
import WorkCard from '../components/WorkCard.vue'
import { vMagnetic } from '../directives/magnetic'

const portfolioTags = ['Vue 3', 'TypeScript', 'Streaming', 'RAG']
const notesTags = ['Vue', 'GSAP', 'Markdown']
const stack = ['Vue 3', 'TypeScript', 'Vite', 'Node.js', 'Tailwind', 'GSAP', 'LLM API', 'RAG']
const marqueeItems = [
  'STREAMING UI',
  'AGENT WORKFLOW',
  'RAG INTERFACE',
  'DESIGN ENGINEERING',
  'PERFORMANCE',
  'AI NATIVE',
]

let observer: IntersectionObserver | null = null

onMounted(() => {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach((el) => el.classList.add('is-in'))
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in')
          observer?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  )

  elements.forEach((el) => observer?.observe(el))
})

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <SiteNav />

  <main id="main">
    <section id="top" class="hero">
      <div class="hero-bg" aria-hidden="true">
        <div class="aurora aurora-a" />
        <div class="aurora aurora-b" />
        <div class="hero-grid" />
      </div>
      <div class="hero-ghost" aria-hidden="true">SAKURAYAE</div>

      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">
            <span class="eyebrow-line" aria-hidden="true" />
            01 / PERSONAL SITE
            <span class="eyebrow-dot" aria-hidden="true" />
            2026
          </p>

          <h1 class="hero-title">
            <span class="line"><span class="line-inner">前端开发</span></span>
            <span class="line line-accent"><span class="line-inner">专注 <em>AI</em></span></span>
          </h1>

          <p class="hero-lede">
            五年 Web 前端，近年来专注 AI 产品的交互层。
            <br class="desktop-only" />
            把流式、Agent、RAG 做成能点的页面。
          </p>

          <div class="hero-actions">
            <a v-magnetic class="btn btn-primary" href="/ai-work/">
              看作品 <span aria-hidden="true">↗</span>
            </a>
            <a v-magnetic class="btn btn-ghost" href="/my-vue-blog/">
              读笔记 <span aria-hidden="true">↘</span>
            </a>
          </div>

          <ul class="hero-meta" aria-label="技术关键词">
            <li><span class="dot dot-blue" aria-hidden="true" />STREAMING</li>
            <li><span class="dot dot-pink" aria-hidden="true" />AGENT</li>
            <li><span class="dot dot-mint" aria-hidden="true" />RAG</li>
          </ul>
        </div>

        <div class="hero-visual">
          <OrbCanvas />
        </div>
      </div>

      <a class="scroll-cue" href="#about" aria-label="向下滚动">
        <span>SCROLL TO EXPLORE</span>
        <i aria-hidden="true" />
      </a>
    </section>

    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        <div v-for="copy in 2" :key="copy" class="marquee-group">
          <span v-for="item in marqueeItems" :key="`${copy}-${item}`">{{ item }} <i>✦</i></span>
        </div>
      </div>
    </div>

    <section id="about" class="section about">
      <div class="container">
        <p class="section-meta reveal">
          <span class="section-num">02</span>
          <span class="section-kicker">ABOUT</span>
          <span class="section-line" aria-hidden="true" />
        </p>

        <h2 class="section-title reveal">
          我不做演示用的 AI。<br />
          <span class="accent-serif">我做能用的界面。</span>
        </h2>

        <div class="about-grid">
          <div class="about-copy reveal" style="--d: 80ms">
            <p>五年 Web 前端经验，近年来把精力放在 AI 产品的交互层：流式输出、工具调用、工作流编排、检索增强。</p>
            <p>我喜欢把复杂的系统拆成可理解、可操作、可验证的界面。比起“看起来很 AI”，我更在意它能不能真的被用起来。</p>
          </div>

          <ul class="about-stats reveal" style="--d: 160ms">
            <li><strong>5<span>+</span></strong><small>年前端经验</small></li>
            <li><strong>3</strong><small>个可交互 AI Demo</small></li>
            <li><strong>∞</strong><small>次重写与打磨</small></li>
          </ul>
        </div>

        <ul class="stack reveal" aria-label="技术栈">
          <li v-for="item in stack" :key="item">{{ item }}</li>
        </ul>
      </div>
    </section>

    <section id="work" class="section work">
      <div class="container">
        <p class="section-meta reveal">
          <span class="section-num">03</span>
          <span class="section-kicker">SELECTED WORK</span>
          <span class="section-line" aria-hidden="true" />
        </p>

        <div class="work-head">
          <h2 class="section-title reveal">
            两个入口。<br />
            <span class="muted">一个是我做的，一个是我写的。</span>
          </h2>
          <a
            class="section-link reveal"
            href="https://github.com/Sakurayae2"
            target="_blank"
            rel="noreferrer"
          >
            全部源码 <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="work-grid">
          <WorkCard
            index="01"
            kicker="PORTFOLIO"
            title="AI 前端作品集"
            description="三个可交互 demo：流式对话、Agent 工作流、RAG 检索。点开就能用，不用配 Key。"
            :tags="portfolioTags"
            href="/ai-work/"
            tone="blue"
            variant="portfolio"
          />
          <WorkCard
            index="02"
            kicker="NOTES"
            title="博客 / 笔记"
            description="学习笔记与技术复盘。流式渲染、虚拟列表、Markdown 编辑器，以及一些踩坑记录。"
            :tags="notesTags"
            href="/my-vue-blog/"
            tone="pink"
            variant="notes"
          />
        </div>
      </div>
    </section>

    <section id="now" class="section now">
      <div class="container">
        <p class="section-meta reveal">
          <span class="section-num">04</span>
          <span class="section-kicker">NOW</span>
          <span class="section-line" aria-hidden="true" />
        </p>

        <div class="now-grid">
          <h2 class="section-title reveal">现在。</h2>

          <div class="now-panel reveal" style="--d: 100ms">
            <div class="now-row">
              <span>STATUS</span>
              <strong><i class="live-dot" aria-hidden="true" />OPEN TO WORK · AI 前端</strong>
            </div>
            <div class="now-row">
              <span>FOCUS</span>
              <strong>AI-native interfaces / 流式交互</strong>
            </div>
            <div class="now-row">
              <span>BUILDING</span>
              <strong>这个站，以及更顺的流式交互</strong>
            </div>
            <div class="now-row">
              <span>READING</span>
              <strong>Streaming UI · Agent UX</strong>
            </div>
          </div>
        </div>

        <p class="now-note reveal">慢一点，但会一直长。</p>
      </div>
    </section>
  </main>

  <SiteFooter />
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 100vh;
  min-height: 100svh;
  padding: 120px 0 80px;
  overflow: hidden;
}

.hero-bg,
.hero-grid {
  position: absolute;
  inset: 0;
}

.hero-bg {
  overflow: hidden;
  pointer-events: none;
}

.aurora {
  position: absolute;
  border-radius: 50%;
}

.aurora-a {
  top: -30vw;
  left: -22vw;
  width: 72vw;
  height: 72vw;
  background: radial-gradient(
    circle,
    rgba(var(--blue-rgb), 0.2),
    rgba(var(--blue-rgb), 0.04) 45%,
    transparent 66%
  );
  animation: drift-a 18s ease-in-out infinite alternate;
}

.aurora-b {
  top: -12vw;
  right: -24vw;
  width: 62vw;
  height: 62vw;
  background: radial-gradient(
    circle,
    rgba(var(--pink-rgb), 0.14),
    rgba(var(--pink-rgb), 0.03) 45%,
    transparent 66%
  );
  animation: drift-b 24s ease-in-out infinite alternate;
}

.hero-grid {
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(ellipse at 50% 38%, #000 18%, transparent 76%);
  -webkit-mask-image: radial-gradient(ellipse at 50% 38%, #000 18%, transparent 76%);
  opacity: 0.85;
}

.hero-ghost {
  position: absolute;
  bottom: -4vw;
  left: 50%;
  z-index: 0;
  font-family: var(--display);
  font-size: 20vw;
  font-weight: 700;
  line-height: 0.7;
  letter-spacing: -0.06em;
  white-space: nowrap;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.05);
  user-select: none;
  pointer-events: none;
  transform: translateX(-50%);
}

.hero-inner {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(360px, 0.98fr);
  gap: clamp(20px, 4vw, 60px);
  align-items: center;
}

.hero-copy {
  position: relative;
  z-index: 2;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 28px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--muted);
}

.eyebrow-line {
  width: 42px;
  height: 1px;
  background: var(--line-strong);
}

.eyebrow-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--blue);
  box-shadow: 0 0 10px var(--blue);
}

.hero-title {
  margin: 0;
  font-family: var(--display);
  font-size: clamp(58px, 9.6vw, 148px);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.065em;
}

.hero-title .line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.04em;
}

.hero-title .line-inner {
  display: block;
  transform: translateY(112%);
  animation: line-up 1.05s var(--ease) 0.12s forwards;
}

.hero-title .line-accent .line-inner {
  animation-delay: 0.24s;
}

.hero-title em {
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.02em;
  background: linear-gradient(100deg, #ffffff 10%, #a9c2ff 48%, #ff9bc5 92%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-lede {
  max-width: 540px;
  margin: 30px 0 0;
  color: var(--muted);
  font-size: clamp(14px, 1.2vw, 17px);
  line-height: 1.9;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 34px;
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  margin: 46px 0 0;
  padding: 0;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  color: var(--muted-2);
  list-style: none;
}

.dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  margin-right: 8px;
  border-radius: 50%;
  vertical-align: 1px;
}

.dot-blue {
  background: var(--blue);
  box-shadow: 0 0 9px rgba(var(--blue-rgb), 0.8);
}

.dot-pink {
  background: var(--pink);
  box-shadow: 0 0 9px rgba(var(--pink-rgb), 0.8);
}

.dot-mint {
  background: var(--mint);
  box-shadow: 0 0 9px rgba(var(--mint-rgb), 0.8);
}

.hero-visual {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
}

.scroll-cue {
  position: absolute;
  bottom: 26px;
  left: var(--pad);
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.2em;
  color: var(--muted-2);
}

.scroll-cue i {
  position: relative;
  display: block;
  width: 1px;
  height: 42px;
  background: linear-gradient(180deg, var(--line-strong), transparent);
}

.scroll-cue i::after {
  position: absolute;
  top: 0;
  left: -2px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--blue);
  box-shadow: 0 0 10px var(--blue);
  content: "";
  animation: scroll-dot 2.2s var(--ease) infinite;
}

.marquee {
  position: relative;
  overflow: hidden;
  padding: 16px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.015);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 34s linear infinite;
}

.marquee-group {
  display: flex;
  align-items: center;
  gap: 44px;
  padding-right: 44px;
}

.marquee span {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.2em;
  color: var(--muted-2);
  white-space: nowrap;
}

.marquee i {
  font-style: normal;
  font-size: 9px;
  color: var(--blue);
  opacity: 0.65;
}

.marquee:hover .marquee-track {
  animation-play-state: paused;
}

.about-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: clamp(40px, 6vw, 96px);
  align-items: start;
  margin-top: clamp(40px, 5vw, 64px);
}

.about-copy p {
  max-width: 56ch;
  margin: 0 0 20px;
  color: var(--muted);
  font-size: clamp(15px, 1.3vw, 17px);
  line-height: 1.95;
  text-wrap: pretty;
}

.about-copy p:first-child {
  color: #cdd5e6;
}

.about-stats {
  margin: 0;
  padding: 0;
  border-left: 1px solid var(--line);
  list-style: none;
}

.about-stats li {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 18px 0 18px 28px;
  border-bottom: 1px solid var(--line);
}

.about-stats li:last-child {
  border-bottom: 0;
}

.about-stats strong {
  min-width: 72px;
  font-family: var(--display);
  font-size: 44px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.about-stats strong span {
  color: var(--blue);
  font-size: 26px;
}

.about-stats small {
  color: var(--muted);
  font-size: 12px;
}

.stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 46px 0 0;
  padding: 0;
  list-style: none;
}

.stack li {
  padding: 8px 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--muted);
  transition:
    color 0.3s var(--ease),
    border-color 0.3s var(--ease),
    background 0.3s var(--ease);
}

.stack li:hover {
  border-color: rgba(var(--blue-rgb), 0.45);
  background: rgba(var(--blue-rgb), 0.06);
  color: var(--text);
}

.work {
  border-top: 1px solid var(--line);
}

.work-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: clamp(36px, 5vw, 56px);
}

.work-head .section-title {
  margin: 0;
}

.section-link {
  flex: none;
  padding-bottom: 5px;
  border-bottom: 1px solid var(--line-strong);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--muted);
  white-space: nowrap;
  transition:
    color 0.3s var(--ease),
    border-color 0.3s var(--ease);
}

.section-link span {
  margin-left: 4px;
  color: var(--blue);
}

.section-link:hover {
  border-color: var(--blue);
  color: var(--text);
}

.work-grid {
  display: grid;
  grid-template-columns: 1.06fr 0.94fr;
  gap: 20px;
  align-items: stretch;
}

.now {
  border-top: 1px solid var(--line);
}

.now-grid {
  display: grid;
  grid-template-columns: 0.55fr 1.45fr;
  gap: clamp(30px, 5vw, 80px);
  align-items: start;
  margin-top: 4px;
}

.now-grid .section-title {
  margin: 0;
}

.now-panel {
  padding: 10px 24px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.01));
}

.now-row {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 20px;
  align-items: center;
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
}

.now-row:last-child {
  border-bottom: 0;
}

.now-row > span {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--muted-2);
}

.now-row strong {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 500;
}

.live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--mint);
  box-shadow: 0 0 12px var(--mint);
  animation: pulse 2.2s ease-in-out infinite;
}

.now-note {
  margin: 28px 0 0;
  font-family: var(--serif);
  font-style: italic;
  font-size: 15px;
  color: var(--muted-2);
}

@keyframes line-up {
  to {
    transform: translateY(0);
  }
}

@keyframes drift-a {
  to {
    transform: translate3d(5vw, 4vw, 0) scale(1.08);
  }
}

@keyframes drift-b {
  to {
    transform: translate3d(-4vw, 6vw, 0) scale(1.12);
  }
}

@keyframes scroll-dot {
  0% {
    opacity: 0;
    transform: translateY(0);
  }
  20% {
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateY(36px);
  }
}

@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.45;
    transform: scale(0.8);
  }
}

@media (max-width: 980px) {
  .hero {
    min-height: auto;
    padding: 140px 0 96px;
  }

  .hero-inner {
    grid-template-columns: 1fr;
  }

  .hero-visual {
    position: absolute;
    top: 4%;
    right: -30%;
    z-index: 0;
    width: 88vw;
    opacity: 0.34;
    pointer-events: none;
  }

  .hero-title {
    font-size: clamp(56px, 15.5vw, 100px);
  }

  .hero-lede {
    max-width: 92%;
  }

  .scroll-cue {
    display: none;
  }

  .about-grid {
    grid-template-columns: 1fr;
  }

  .about-stats {
    border-left: 0;
  }

  .about-stats li {
    padding-left: 0;
    border-top: 1px solid var(--line);
    border-bottom: 0;
  }

  .about-stats li:last-child {
    border-bottom: 0;
  }

  .work-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }

  .work-grid {
    grid-template-columns: 1fr;
  }

  .now-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .hero {
    padding-top: 124px;
  }

  .hero-copy {
    z-index: 3;
  }

  .hero-visual {
    top: 0;
    right: -40%;
    width: 104vw;
    opacity: 0.26;
  }

  .hero-title {
    font-size: clamp(50px, 17vw, 74px);
    letter-spacing: -0.055em;
  }

  .hero-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .hero-actions .btn {
    width: 100%;
    padding-inline: 12px;
  }

  .hero-meta {
    gap: 16px;
    font-size: 9px;
    letter-spacing: 0.08em;
  }

  .hero-ghost {
    bottom: 2vw;
    font-size: 26vw;
  }

  .desktop-only {
    display: none;
  }

  .now-row {
    grid-template-columns: 80px 1fr;
    gap: 14px;
  }

  .now-panel {
    padding: 8px 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-title .line-inner {
    transform: none;
    animation: none;
  }

  .aurora {
    animation: none;
  }

  .scroll-cue i::after {
    animation: none;
  }

  .marquee-track {
    animation: none;
  }

  .live-dot {
    animation: none;
  }

  .stack li {
    transition: none;
  }
}
</style>
