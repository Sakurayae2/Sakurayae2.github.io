<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const wrapEl = ref<HTMLDivElement | null>(null)
const canvasEl = ref<HTMLCanvasElement | null>(null)

let wrapNode: HTMLDivElement | null = null
let ctx: CanvasRenderingContext2D | null = null
let resizeObserver: ResizeObserver | null = null
let intersectionObserver: IntersectionObserver | null = null
let raf = 0
let running = false
let reducedMotion = false
let width = 1
let height = 1
let dpr = 1
let time = 0
let pointerX = 0
let pointerY = 0
let targetX = 0
let targetY = 0

const TAU = Math.PI * 2
const COLORS = ['110,168,255', '255,121,176', '125,240,207', '226,233,255']

interface Particle {
  x: number
  y: number
  z: number
  size: number
  color: number
  phase: number
}

let particles: Particle[] = []

function buildParticles(count: number) {
  const next: Particle[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2
    const radius = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = golden * i

    next.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
      size: 0.6 + Math.random() * 1.2,
      color: i % COLORS.length,
      phase: Math.random() * TAU,
    })
  }

  particles = next
}

function draw() {
  const context = ctx
  if (!context) return

  context.clearRect(0, 0, width, height)

  const cx = width / 2
  const cy = height / 2
  const radius = Math.min(width, height) * 0.36

  const glow = context.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.7)
  glow.addColorStop(0, 'rgba(110, 168, 255, 0.15)')
  glow.addColorStop(0.45, 'rgba(255, 121, 176, 0.05)')
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)')
  context.fillStyle = glow
  context.fillRect(0, 0, width, height)

  const rotY = time * 0.14 + pointerX * 0.55
  const rotX = Math.sin(time * 0.18) * 0.16 + pointerY * 0.32
  const cosY = Math.cos(rotY)
  const sinY = Math.sin(rotY)
  const cosX = Math.cos(rotX)
  const sinX = Math.sin(rotX)

  context.globalCompositeOperation = 'lighter'

  for (const particle of particles) {
    const x1 = particle.x * cosY - particle.z * sinY
    const z1 = particle.x * sinY + particle.z * cosY
    const y1 = particle.y * cosX - z1 * sinX
    const z2 = particle.y * sinX + z1 * cosX

    const perspective = 1.4 / (2.1 + z2)
    const px = cx + x1 * radius * perspective
    const py = cy + y1 * radius * perspective
    const depth = (1 - z2) / 2
    const flicker = 0.82 + Math.sin(time * 1.8 + particle.phase) * 0.18
    const alpha = (0.08 + depth * 0.7) * flicker
    const size = particle.size * (0.45 + depth)
    const color = COLORS[particle.color] ?? COLORS[0]

    context.beginPath()
    context.arc(px, py, size, 0, TAU)
    context.fillStyle = `rgba(${color}, ${alpha})`
    context.fill()

    if (depth > 0.86) {
      context.beginPath()
      context.arc(px, py, size * 3.2, 0, TAU)
      context.fillStyle = `rgba(${color}, 0.05)`
      context.fill()
    }
  }

  context.globalCompositeOperation = 'source-over'
}

function resize() {
  const wrap = wrapEl.value
  const canvas = canvasEl.value
  if (!wrap || !canvas) return

  const rect = wrap.getBoundingClientRect()
  width = Math.max(1, rect.width)
  height = Math.max(1, rect.height)
  dpr = Math.min(window.devicePixelRatio || 1, 2)

  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`

  const context = canvas.getContext('2d')
  ctx = context
  if (context) context.setTransform(dpr, 0, 0, dpr, 0, 0)

  const count = width < 560 ? 520 : 900
  if (particles.length !== count) buildParticles(count)

  draw()
}

function frame() {
  if (!running) return

  time += 0.006
  pointerX += (targetX - pointerX) * 0.05
  pointerY += (targetY - pointerY) * 0.05
  draw()

  raf = requestAnimationFrame(frame)
}

function start() {
  if (running || reducedMotion) return
  running = true
  raf = requestAnimationFrame(frame)
}

function stop() {
  running = false
  cancelAnimationFrame(raf)
  raf = 0
}

function onPointerMove(event: PointerEvent) {
  const wrap = wrapEl.value
  if (!wrap) return

  const rect = wrap.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return

  targetX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
  targetY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))
}

function onPointerLeave() {
  targetX = 0
  targetY = 0
}

onMounted(() => {
  wrapNode = wrapEl.value
  if (!wrapNode) return

  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  resizeObserver = new ResizeObserver(() => {
    resize()
  })
  resizeObserver.observe(wrapNode)
  resize()

  if (reducedMotion) return

  wrapNode.addEventListener('pointermove', onPointerMove, { passive: true })
  wrapNode.addEventListener('pointerleave', onPointerLeave)

  intersectionObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0]
      if (!entry) return
      if (entry.isIntersecting) start()
      else stop()
    },
    { threshold: 0.05 },
  )
  intersectionObserver.observe(wrapNode)
  start()
})

onUnmounted(() => {
  stop()
  resizeObserver?.disconnect()
  intersectionObserver?.disconnect()
  if (wrapNode) {
    wrapNode.removeEventListener('pointermove', onPointerMove)
    wrapNode.removeEventListener('pointerleave', onPointerLeave)
  }
})
</script>

<template>
  <div ref="wrapEl" class="orb">
    <div class="orb-glow" aria-hidden="true" />
    <div class="cross-x" aria-hidden="true" />
    <div class="cross-y" aria-hidden="true" />
    <canvas ref="canvasEl" aria-hidden="true" />

    <svg class="orb-rings" viewBox="0 0 520 520" aria-hidden="true">
      <g class="ring-g ring-g1">
        <ellipse cx="260" cy="260" rx="248" ry="86" transform="rotate(-18 260 260)" />
        <circle class="orbit-dot dot-blue" cx="496" cy="183" r="2.6" />
      </g>
      <g class="ring-g ring-g2">
        <ellipse cx="260" cy="260" rx="212" ry="70" transform="rotate(34 260 260)" />
        <circle class="orbit-dot dot-pink" cx="436" cy="378" r="2.2" />
      </g>
      <g class="ring-g ring-g3">
        <ellipse cx="260" cy="260" rx="170" ry="58" transform="rotate(76 260 260)" />
      </g>
    </svg>

    <span class="orb-label label-a">AI NATIVE</span>
    <span class="orb-label label-b">2026 / BUILD</span>
    <span class="orb-label label-c">SAKURAYAE</span>
  </div>
</template>

<style scoped>
.orb {
  position: relative;
  display: grid;
  width: min(540px, 100%);
  aspect-ratio: 1;
  place-items: center;
}

.orb canvas {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
}

.orb-glow {
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(110, 168, 255, 0.18),
    rgba(255, 121, 176, 0.06) 42%,
    transparent 68%
  );
  filter: blur(12px);
}

.orb-rings {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.orb-rings ellipse {
  fill: none;
  stroke: rgba(255, 255, 255, 0.1);
  stroke-width: 1;
}

.ring-g1 ellipse {
  stroke: rgba(110, 168, 255, 0.22);
  stroke-dasharray: 2 9;
}

.ring-g2 ellipse {
  stroke: rgba(255, 121, 176, 0.2);
  stroke-dasharray: 1 11;
}

.ring-g3 ellipse {
  stroke: rgba(255, 255, 255, 0.08);
}

.ring-g {
  transform-box: fill-box;
  transform-origin: center;
}

.ring-g1 {
  animation: orbit 26s linear infinite;
}

.ring-g2 {
  animation: orbit 38s linear infinite reverse;
}

.ring-g3 {
  animation: orbit 52s linear infinite;
}

.orbit-dot {
  stroke: none;
}

.dot-blue {
  fill: var(--blue);
  filter: drop-shadow(0 0 6px rgba(110, 168, 255, 0.9));
}

.dot-pink {
  fill: var(--pink);
  filter: drop-shadow(0 0 6px rgba(255, 121, 176, 0.8));
}

.orb-label {
  position: absolute;
  z-index: 3;
  font-family: var(--mono);
  font-size: 8px;
  letter-spacing: 0.16em;
  color: var(--muted-2);
  white-space: nowrap;
}

.label-a {
  top: 9%;
  right: 1%;
}

.label-b {
  bottom: 12%;
  left: 2%;
}

.label-c {
  top: 45%;
  left: -2%;
  letter-spacing: 0.3em;
  writing-mode: vertical-rl;
}

.cross-x,
.cross-y {
  position: absolute;
  z-index: 0;
  background: linear-gradient(90deg, transparent, var(--line), transparent);
}

.cross-x {
  top: 50%;
  right: 4%;
  left: 4%;
  height: 1px;
}

.cross-y {
  top: 4%;
  bottom: 4%;
  left: 50%;
  width: 1px;
  background: linear-gradient(180deg, transparent, var(--line), transparent);
}

@keyframes orbit {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ring-g {
    animation: none;
  }
}

@media (max-width: 980px) {
  .orb {
    width: min(440px, 76vw);
  }
}
</style>
