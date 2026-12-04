<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'

const scrolled = ref(false)
const menuOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 24
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') menuOpen.value = false
}

function close() {
  menuOpen.value = false
}

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="nav" :class="{ 'is-scrolled': scrolled, 'is-open': menuOpen }">
    <div class="nav-inner">
      <a class="brand" href="#top" aria-label="Sakurayae 首页" @click="close">
        <span class="brand-mark" aria-hidden="true" />
        <span>Sakurayae</span>
      </a>

      <nav class="nav-links" aria-label="主导航">
        <a href="#work">作品</a>
        <a href="#about">关于</a>
        <a href="/my-vue-blog/">笔记</a>
        <a class="nav-gh" href="https://github.com/Sakurayae2" target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <button
        class="menu-btn"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        @click="menuOpen = !menuOpen"
      >
        <span>{{ menuOpen ? '关闭' : '菜单' }}</span>
        <i class="menu-icon" :class="{ 'is-x': menuOpen }" aria-hidden="true"><b /><b /></i>
      </button>
    </div>

    <Transition name="menu">
      <div v-if="menuOpen" id="mobile-menu" class="mobile-menu">
        <nav aria-label="移动端导航">
          <a href="#work" @click="close"><span>01</span>作品</a>
          <a href="#about" @click="close"><span>02</span>关于</a>
          <a href="/my-vue-blog/" @click="close"><span>03</span>笔记</a>
          <a
            href="https://github.com/Sakurayae2"
            target="_blank"
            rel="noreferrer"
            @click="close"
          >
            <span>04</span>GitHub ↗
          </a>
        </nav>
        <p class="menu-foot">前端开发 / 专注 AI · 2026</p>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 130;
  border-bottom: 1px solid transparent;
  transition:
    background 0.35s var(--ease),
    border-color 0.35s var(--ease),
    backdrop-filter 0.35s var(--ease);
}

.nav.is-scrolled {
  border-bottom-color: var(--line);
  background: rgba(5, 6, 10, 0.72);
  backdrop-filter: blur(18px);
}

.nav-inner {
  position: relative;
  z-index: 130;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1240px;
  margin-inline: auto;
  padding: 18px var(--pad);
  gap: 24px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--display);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.brand-mark {
  width: 13px;
  height: 13px;
  background: linear-gradient(135deg, var(--blue), var(--pink));
  box-shadow: 0 0 18px rgba(var(--blue-rgb), 0.65);
  clip-path: polygon(
    50% 0%,
    61% 39%,
    100% 50%,
    61% 61%,
    50% 100%,
    39% 61%,
    0% 50%,
    39% 39%
  );
  animation: brand-spin 14s linear infinite;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: clamp(20px, 2.6vw, 38px);
}

.nav-links a {
  position: relative;
  padding-block: 8px;
  color: var(--muted);
  font-size: 13px;
  transition: color 0.3s var(--ease);
}

.nav-links a::after {
  position: absolute;
  right: 0;
  bottom: 2px;
  left: 0;
  height: 1px;
  background: linear-gradient(90deg, var(--blue), var(--pink));
  content: "";
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.35s var(--ease);
}

.nav-links a:hover {
  color: var(--text);
}

.nav-links a:hover::after {
  transform: scaleX(1);
}

.nav-links .nav-gh {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--text);
  background: rgba(255, 255, 255, 0.02);
}

.nav-links .nav-gh::after {
  display: none;
}

.nav-links .nav-gh:hover {
  border-color: rgba(var(--blue-rgb), 0.5);
  background: rgba(var(--blue-rgb), 0.08);
}

.nav-gh span {
  font-size: 11px;
  color: var(--blue);
}

.menu-btn {
  display: none;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.02);
  color: var(--muted);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.12em;
}

.menu-icon {
  position: relative;
  display: block;
  width: 16px;
  height: 10px;
}

.menu-icon b {
  position: absolute;
  left: 0;
  width: 16px;
  height: 1px;
  background: currentColor;
  transition: transform 0.35s var(--ease), top 0.35s var(--ease), bottom 0.35s var(--ease);
}

.menu-icon b:first-child {
  top: 2px;
}

.menu-icon b:last-child {
  bottom: 2px;
}

.menu-icon.is-x b:first-child {
  top: 4px;
  transform: rotate(45deg);
}

.menu-icon.is-x b:last-child {
  bottom: 5px;
  transform: rotate(-45deg);
}

.mobile-menu {
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 110px var(--pad) 32px;
  overflow-y: auto;
  background: rgba(5, 6, 10, 0.97);
  backdrop-filter: blur(24px);
}

.mobile-menu nav {
  display: flex;
  flex-direction: column;
}

.mobile-menu nav a {
  display: flex;
  align-items: baseline;
  gap: 18px;
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
  font-family: var(--display);
  font-size: clamp(34px, 9vw, 56px);
  font-weight: 600;
  letter-spacing: -0.04em;
  transition:
    color 0.3s var(--ease),
    transform 0.3s var(--ease);
}

.mobile-menu nav a span {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--muted-2);
}

.mobile-menu nav a:hover {
  color: var(--blue);
  transform: translateX(8px);
}

.menu-foot {
  margin: 40px 0 0;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--muted-2);
}

.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.35s var(--ease),
    transform 0.35s var(--ease);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

@keyframes brand-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 860px) {
  .nav-links {
    display: none;
  }

  .menu-btn {
    display: inline-flex;
  }

  .nav-inner {
    padding-block: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .brand-mark {
    animation: none;
  }

  .menu-enter-active,
  .menu-leave-active {
    transition: none;
  }
}
</style>
