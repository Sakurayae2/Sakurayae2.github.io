<script setup lang="ts">
import { vMagnetic } from '../directives/magnetic'

const year = new Date().getFullYear()
</script>

<template>
  <footer id="contact" class="footer">
    <div class="container">
      <div class="footer-top">
        <p class="section-meta reveal">
          <span class="section-num">05</span>
          <span class="section-kicker">CONTACT</span>
        </p>
        <h2 class="footer-title reveal" style="--d: 80ms">
          一起做点<br />
          <em class="footer-em">有意思的。</em>
        </h2>
        <div class="footer-actions reveal" style="--d: 160ms">
          <a
            v-magnetic
            class="btn btn-primary"
            href="https://github.com/Sakurayae2"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a v-magnetic class="btn btn-ghost" href="/ai-work/">
            作品集 <span aria-hidden="true">↗</span>
          </a>
          <a v-magnetic class="btn btn-ghost" href="/my-vue-blog/">
            博客 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© {{ year }} Sakurayae</span>
        <span>Designed &amp; built with Vue</span>
        <a href="#top">回到顶部 <span aria-hidden="true">↑</span></a>
      </div>

      <div class="footer-ghost" aria-hidden="true">SAKURAYAE</div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  padding: clamp(80px, 10vw, 130px) 0 32px;
  overflow: hidden;
  border-top: 1px solid var(--line);
}

.footer-top {
  position: relative;
  z-index: 1;
}

.footer-title {
  margin: 0;
  font-family: var(--display);
  font-size: clamp(44px, 8vw, 92px);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.05em;
}

.footer-em {
  font-family: var(--serif);
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.02em;
  background: linear-gradient(100deg, #ffffff 8%, #a9c2ff 52%, #ff9bc5 95%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.footer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 36px;
}

.footer-bottom {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
  margin-top: clamp(60px, 8vw, 96px);
  padding-top: 22px;
  border-top: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  color: var(--muted-2);
}

.footer-bottom a {
  transition: color 0.3s var(--ease);
}

.footer-bottom a:hover {
  color: var(--text);
}

.footer-ghost {
  margin-top: 36px;
  font-family: var(--display);
  font-size: clamp(88px, 18vw, 260px);
  font-weight: 700;
  line-height: 0.75;
  letter-spacing: -0.06em;
  text-align: center;
  white-space: nowrap;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.055);
  user-select: none;
  pointer-events: none;
  transform: translateY(16%);
}

@media (max-width: 640px) {
  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-ghost {
    font-size: 26vw;
    text-align: left;
  }
}
</style>
