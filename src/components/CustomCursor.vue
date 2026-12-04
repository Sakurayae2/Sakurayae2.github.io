<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const enabled = ref(false)
const dotEl = ref<HTMLDivElement | null>(null)
const ringEl = ref<HTMLDivElement | null>(null)

let raf = 0
let x = -100
let y = -100
let ringX = -100
let ringY = -100
let visible = false

function loop() {
  ringX += (x - ringX) * 0.18
  ringY += (y - ringY) * 0.18

  if (ringEl.value) {
    ringEl.value.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
    ringEl.value.style.opacity = visible ? '1' : '0'
  }

  if (dotEl.value) {
    dotEl.value.style.transform = `translate3d(${x}px, ${y}px, 0)`
    dotEl.value.style.opacity = visible ? '1' : '0'
  }

  raf = requestAnimationFrame(loop)
}

function onPointerMove(event: PointerEvent) {
  x = event.clientX
  y = event.clientY
  visible = true

  const target = event.target
  const interactive =
    target instanceof Element
      ? target.closest('a, button, [data-cursor="hover"]')
      : null
  ringEl.value?.classList.toggle('is-hover', Boolean(interactive))
}

function onLeave() {
  visible = false
}

onMounted(() => {
  if (!window.matchMedia('(pointer: fine)').matches) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  enabled.value = true
  document.documentElement.classList.add('has-custom-cursor')
  document.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('pointerleave', onLeave)
  window.addEventListener('blur', onLeave)
  raf = requestAnimationFrame(loop)
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  document.documentElement.classList.remove('has-custom-cursor')
  document.removeEventListener('pointermove', onPointerMove)
  document.removeEventListener('pointerleave', onLeave)
  window.removeEventListener('blur', onLeave)
})
</script>

<template>
  <div v-if="enabled" aria-hidden="true">
    <div ref="ringEl" class="cursor-ring" />
    <div ref="dotEl" class="cursor-dot" />
  </div>
</template>

<style scoped>
.cursor-dot,
.cursor-ring {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2000;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
  will-change: transform;
}

.cursor-dot {
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  background: #fff;
  mix-blend-mode: difference;
  transition: opacity 0.2s linear;
}

.cursor-ring {
  width: 36px;
  height: 36px;
  margin: -18px 0 0 -18px;
  border: 1px solid rgba(255, 255, 255, 0.55);
  mix-blend-mode: difference;
  transition:
    width 0.28s var(--ease),
    height 0.28s var(--ease),
    margin 0.28s var(--ease),
    border-color 0.28s var(--ease),
    opacity 0.2s linear;
}

.cursor-ring.is-hover {
  width: 58px;
  height: 58px;
  margin: -29px 0 0 -29px;
  border-color: rgba(var(--blue-rgb), 0.9);
}
</style>
