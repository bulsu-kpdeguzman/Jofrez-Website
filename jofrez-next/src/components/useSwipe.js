import { useRef } from 'react'

export default function useSwipe(move) {
  const start = useRef(null)

  return {
    onPointerDown(event) {
      if (event.pointerType === 'mouse') return
      start.current = event.isPrimary
        ? { id: event.pointerId, x: event.clientX, y: event.clientY }
        : null
    },
    onPointerCancel() {
      start.current = null
    },
    onPointerUp(event) {
      const origin = start.current
      if (!origin || origin.id !== event.pointerId) return
      start.current = null
      const dx = event.clientX - origin.x
      const dy = event.clientY - origin.y
      // Ignore taps and gestures intended to scroll the page.
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return
      move(dx < 0 ? 1 : -1)
    },
  }
}
