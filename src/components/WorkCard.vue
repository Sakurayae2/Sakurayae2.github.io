<script setup lang="ts">
interface Props {
  index: string
  kicker: string
  title: string
  description: string
  tags: string[]
  href: string
  tone: 'blue' | 'pink'
  variant: 'portfolio' | 'notes'
}

defineProps<Props>()

function onPointerMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return

  const el = event.currentTarget
  if (!(el instanceof HTMLElement)) return

  const rect = el.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height

  el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`)
  el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
}

function onPointerLeave(event: PointerEvent) {
  const el = event.currentTarget
  if (!(el instanceof HTMLElement)) return

  el.style.setProperty('--ry', '0deg')
  el.style.setProperty('--rx', '0deg')
  el.style.setProperty('--mx', '50%')
  el.style.setProperty('--my', '50%')
}
</script>

<template>
  <a
    class="work-card"
    :class="[`tone-${tone}`, `is-${variant}`]"
    :href="href"
    data-cursor="hover"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <div class="card-glow" aria-hidden="true" />

    <div class="card-top">
      <span>{{ index }}</span>
      <span>{{ kicker }}</span>
      <span class="arrow" aria-hidden="true">↗</span>
    </div>

    <div class="card-visual" aria-hidden="true">
      <div v-if="variant === 'portfolio'" class="mini-chat">
        <div class="mini-bar">
          <i /><i /><i />
          <span>streamChat</span>
        </div>
        <div class="bubble user">帮我把这段接口文档写成 TS 类型</div>
        <div class="bubble ai">好的，先拆成三个接口。<span class="caret" /></div>
        <div class="mini-lines"><i /><i /><i /></div>
      </div>

      <div v-else class="mini-note">
        <div class="mini-note-meta">2026.12 / NOTES</div>
        <div class="mini-note-title">流式渲染的<br />三个边界</div>
        <div class="mini-note-lines"><i /><i /><i /><i /></div>
        <div class="mini-note-tags">VUE · STREAMING</div>
      </div>
    </div>

    <div class="card-copy">
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
      <ul class="tags">
        <li v-for="tag in tags" :key="tag">{{ tag }}</li>
      </ul>
    </div>
  </a>
</template>

<style scoped>
.work-card {
  --rx: 0deg;
  --ry: 0deg;
  --mx: 50%;
  --my: 50%;
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 520px;
  padding: 24px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 20px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.012));
  transform: perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry));
  transform-style: preserve-3d;
  transition:
    transform 0.35s var(--ease),
    border-color 0.35s var(--ease),
    box-shadow 0.35s var(--ease);
}

.work-card:hover {
  border-color: rgba(var(--blue-rgb), 0.34);
  box-shadow: 0 32px 90px -48px rgba(var(--blue-rgb), 0.5);
}

.work-card.tone-pink:hover {
  border-color: rgba(var(--pink-rgb), 0.32);
  box-shadow: 0 32px 90px -48px rgba(var(--pink-rgb), 0.42);
}

.card-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    420px circle at var(--mx) var(--my),
    rgba(var(--blue-rgb), 0.16),
    transparent 46%
  );
  opacity: 0;
  transition: opacity 0.35s var(--ease);
}

.tone-pink .card-glow {
  background: radial-gradient(
    420px circle at var(--mx) var(--my),
    rgba(var(--pink-rgb), 0.14),
    transparent 46%
  );
}

.work-card:hover .card-glow {
  opacity: 1;
}

.card-top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--muted-2);
}

.card-top span:first-child {
  color: var(--blue);
}

.tone-pink .card-top span:first-child {
  color: var(--pink);
}

.card-top .arrow {
  display: grid;
  width: 32px;
  height: 32px;
  margin-left: auto;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--muted);
  place-items: center;
  transition:
    color 0.3s var(--ease),
    border-color 0.3s var(--ease),
    transform 0.3s var(--ease);
}

.work-card:hover .card-top .arrow {
  border-color: var(--line-strong);
  color: var(--text);
  transform: translate(2px, -2px);
}

.card-visual {
  position: relative;
  z-index: 2;
  display: grid;
  height: 220px;
  margin: 26px 0 28px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #080b12;
  place-items: center;
}

.card-visual::before {
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 80% at 50% 0%, rgba(var(--blue-rgb), 0.12), transparent 70%);
  content: "";
}

.tone-pink .card-visual::before {
  background: radial-gradient(60% 80% at 50% 0%, rgba(var(--pink-rgb), 0.1), transparent 70%);
}

.mini-chat {
  position: relative;
  width: 82%;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  background: #0c101a;
  box-shadow: 0 24px 50px -24px #000;
  transform: translateZ(30px);
  transition: transform 0.45s var(--ease);
}

.work-card:hover .mini-chat,
.work-card:hover .mini-note {
  transform: translateZ(42px) translateY(-4px);
}

.mini-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  font-family: var(--mono);
  font-size: 8px;
  color: var(--muted-2);
}

.mini-bar i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.18);
}

.mini-bar span {
  margin-left: 6px;
}

.bubble {
  max-width: 85%;
  margin: 10px 12px;
  padding: 8px 10px;
  border-radius: 9px;
  font-size: 9px;
  line-height: 1.55;
}

.bubble.user {
  margin-left: auto;
  border: 1px solid rgba(var(--blue-rgb), 0.25);
  background: linear-gradient(120deg, rgba(var(--blue-rgb), 0.25), rgba(var(--blue-rgb), 0.12));
  color: #dce8ff;
}

.bubble.ai {
  border: 1px solid rgba(255, 255, 255, 0.07);
  background: rgba(255, 255, 255, 0.045);
  color: var(--muted);
}

.caret {
  display: inline-block;
  width: 2px;
  height: 8px;
  margin-left: 3px;
  background: var(--blue);
  vertical-align: -1px;
  animation: blink 1s steps(1) infinite;
}

.mini-lines {
  display: grid;
  gap: 5px;
  padding: 0 12px 12px;
}

.mini-lines i {
  display: block;
  height: 3px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.07);
}

.mini-lines i:nth-child(2) {
  width: 84%;
}

.mini-lines i:nth-child(3) {
  width: 62%;
}

.mini-note {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 78%;
  height: 86%;
  padding: 18px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  background: #0d0e14;
  box-shadow: 0 24px 50px -24px #000;
  transform: translateZ(30px);
  transition: transform 0.45s var(--ease);
}

.mini-note-meta {
  font-family: var(--mono);
  font-size: 8px;
  letter-spacing: 0.14em;
  color: var(--pink);
}

.mini-note-title {
  margin: 14px 0 16px;
  font-family: var(--serif);
  font-size: clamp(18px, 2vw, 24px);
  line-height: 1.2;
  color: #f4f1ea;
}

.mini-note-lines {
  display: grid;
  gap: 6px;
}

.mini-note-lines i {
  display: block;
  height: 3px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.08);
}

.mini-note-lines i:nth-child(2) {
  width: 90%;
}

.mini-note-lines i:nth-child(3) {
  width: 74%;
}

.mini-note-lines i:nth-child(4) {
  width: 48%;
}

.mini-note-tags {
  margin-top: auto;
  font-family: var(--mono);
  font-size: 7px;
  letter-spacing: 0.12em;
  color: var(--muted-2);
}

.card-copy {
  position: relative;
  z-index: 2;
  margin-top: auto;
}

.card-copy h3 {
  margin: 0 0 10px;
  font-family: var(--display);
  font-size: 30px;
  font-weight: 600;
  letter-spacing: -0.03em;
}

.card-copy p {
  max-width: 42ch;
  margin: 0 0 18px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.75;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tags li {
  padding: 5px 8px;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.1em;
  color: var(--muted-2);
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@media (max-width: 980px) {
  .work-card {
    min-height: 480px;
  }

  .card-visual {
    height: 200px;
  }
}

@media (max-width: 540px) {
  .work-card {
    min-height: 440px;
    padding: 20px;
  }

  .card-copy h3 {
    font-size: 26px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .work-card {
    transform: none;
    transition: none;
  }

  .card-glow {
    display: none;
  }

  .caret {
    animation: none;
  }

  .work-card:hover .mini-chat,
  .work-card:hover .mini-note {
    transform: translateZ(30px);
  }
}
</style>
