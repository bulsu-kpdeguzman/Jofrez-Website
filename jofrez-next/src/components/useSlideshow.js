import { useEffect, useEffectEvent, useRef, useState } from 'react'

export default function useSlideshow(advance, delay, position) {
  const container = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const tick = useEffectEvent(advance)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(container.current)
    function syncMotion() {
      setPlaying(!reducedMotion.matches)
    }
    syncMotion()
    reducedMotion.addEventListener('change', syncMotion)
    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', syncMotion)
    }
  }, [])

  useEffect(() => {
    if (!playing || !visible || interacting) return
    const timer = setInterval(() => {
      if (document.hidden || document.querySelector('dialog[open]')) return
      if (container.current.querySelector(':focus-visible')) return
      tick()
    }, delay)
    return () => clearInterval(timer)
  }, [playing, visible, interacting, delay, position])

  return {
    containerProps: {
      ref: container,
      onTouchStart: () => setInteracting(true),
      onTouchEnd: () => setInteracting(false),
      onTouchCancel: () => setInteracting(false),
    },
  }
}
