<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const done = ref(false)
const hidden = ref(false)
let timerA = 0
let timerB = 0

function finish() {
  hidden.value = true
  document.documentElement.style.overflow = ''
}

onMounted(() => {
  try {
    if (sessionStorage.getItem('sakurayae-intro-seen') === '1') {
      hidden.value = true
      return
    }
  } catch {
    // sessionStorage can be unavailable in privacy modes; show the intro once.
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hidden.value = true
    return
  }

  document.documentElement.style.overflow = 'hidden'

  timerA = window.setTimeout(() => {
    done.value = true
    try {
      sessionStorage.setItem('sakurayae-intro-seen', '1')
    } catch {
      // Ignore storage failures.
    }
  }, 800)

  timerB = window.setTimeout(finish, 1800)
})

onUnmounted(() => {
  window.clearTimeout(timerA)
  window.clearTimeout(timerB)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <div v-if="!hidden" class="intro" :class="{ done }" aria-hidden="true">
    <div class="intro-mark">Sakurayae<span>.</span></div>
    <div class="intro-line"><i /></div>
    <div class="intro-meta">PORTFOLIO / 2026</div>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #05060a;
  transition: transform 0.95s var(--ease);
}

.intro.done {
  transform: translateY(-100%);
}

.intro-mark {
  font-family: var(--display);
  font-size: clamp(28px, 4vw, 48px);
  font-weight: 600;
  letter-spacing: -0.035em;
}

.intro-mark span {
  color: var(--blue);
}

.intro-line {
  width: min(260px, 50vw);
  height: 1px;
  margin-top: 20px;
  overflow: hidden;
  background: var(--line);
}

.intro-line i {
  display: block;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, var(--blue), var(--pink));
  transform-origin: left center;
  animation: intro-line 1.1s var(--ease) forwards;
}

.intro-meta {
  position: absolute;
  bottom: 30px;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.2em;
  color: var(--muted-2);
}

@keyframes intro-line {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .intro {
    transition: none;
  }

  .intro-line i {
    animation: none;
  }
}
</style>
