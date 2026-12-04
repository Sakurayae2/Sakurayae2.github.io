import type { ObjectDirective } from 'vue'

type MagneticElement = HTMLElement & {
  _magneticCleanup?: () => void
}

export const vMagnetic: ObjectDirective<MagneticElement> = {
  mounted(el) {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      const x = event.clientX - rect.left - rect.width / 2
      const y = event.clientY - rect.top - rect.height / 2
      el.style.transform = `translate(${x * 0.18}px, ${y * 0.24}px)`
    }

    const onLeave = () => {
      el.style.transform = ''
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    el._magneticCleanup = () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      el.style.transform = ''
    }
  },

  unmounted(el) {
    el._magneticCleanup?.()
  },
}
