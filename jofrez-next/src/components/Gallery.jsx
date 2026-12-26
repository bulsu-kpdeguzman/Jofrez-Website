'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { dishPhotos } from '../data/dishPhotos'
import pancit from '../assets/pancit.webp'
import { PhotoViewer } from './PhotoGrid'
import useSlideshow from './useSlideshow'
import './Gallery.css'

const dishes = [
  'Sizzling Beef Salpicao', 'Camaron Rebusado', 'Sweet & Sour Pork',
  'Pancit Palabok', 'Sizzling Chicken Teriyaki', 'Beef w/ Broccoli',
  'Chaofan w/ Siomai', 'Sinigang na Hipon', 'Pork Tonkatsu',
  'Sizzling Bicol Express', 'Bagnet Pares', 'Chopsuey',
  'Sizzling Chicken Delight', 'Lechon Kawali Silog', 'Beef Kare-Kare',
  'Tempura', 'Sizzling Beef Caldereta',
]

const photos = [
  ...dishes.map(alt => ({ src: dishPhotos[alt], alt })),
  { src: pancit, alt: 'Pancit topped with crispy pork' },
]

export default function Gallery() {
  const track = useRef(null)
  const viewer = useRef(null)
  const [first, setFirst] = useState(0)
  const [visible, setVisible] = useState(3)

  useEffect(() => {
    const row = track.current
    function syncPosition() {
      const step = row.children[1].offsetLeft - row.children[0].offsetLeft
      const count = Math.round(row.clientWidth / row.firstElementChild.offsetWidth)
      const position = Math.round(row.scrollLeft / step)
      setVisible(count)
      setFirst(Math.max(0, Math.min(position, photos.length - count)))
    }
    const resize = new ResizeObserver(syncPosition)
    resize.observe(row)
    resize.observe(row.firstElementChild)
    row.addEventListener('scroll', syncPosition)
    return () => {
      resize.disconnect()
      row.removeEventListener('scroll', syncPosition)
    }
  }, [])

  function move(direction) {
    const last = photos.length - visible
    const wrapping = direction < 0 ? first === 0 : first === last
    const next = wrapping ? last - first : Math.max(0, Math.min(first + direction * visible, last))
    track.current.scrollTo({
      left: track.current.children[next].offsetLeft,
      behavior: wrapping ? 'instant' : 'auto',
    })
  }

  const slideshow = useSlideshow(() => move(1), 4500, first)

  function handleKeys(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const row = track.current
    const direction = event.key === 'ArrowLeft' ? -1 : 1
    const current = Array.from(row.children).indexOf(event.target)
    if (current < 0) return move(direction)
    const next = (current + direction + photos.length) % photos.length
    focusDish(next)
  }

  function focusDish(index) {
    const dish = track.current.children[index]
    dish.focus({ preventScroll: true })
    dish.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
  }

  return (
    <section id="gallery" aria-labelledby="gallery-title" aria-roledescription="carousel">
      <div className="wrap" onKeyDown={handleKeys} {...slideshow.containerProps}>
        <h2 id="gallery-title">Gallery</h2>
        <div className="gallery-track" ref={track}>
          {photos.map((photo, i) => (
            <button className="thumbnail" key={photo.alt} aria-haspopup="dialog"
              tabIndex={i >= first && i < first + visible ? 0 : -1}
              onClick={() => viewer.current.open(i)}>
              <Image src={photo.src} alt={photo.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      <PhotoViewer ref={viewer} photos={photos} label="Gallery" onDismiss={focusDish} />
    </section>
  )
}
