'use client'

import Image from 'next/image'
import { useState } from 'react'
import heroPhoto from '../assets/sisig.webp'
import pancit from '../assets/pancit.webp'
import { dishPhotos } from '../data/dishPhotos'
import useSlideshow from './useSlideshow'
import useSwipe from './useSwipe'

const slides = [
  { src: heroPhoto, alt: 'Sizzling sisig topped with egg and fresh chilies' },
  { src: dishPhotos.Tempura, alt: 'Tempura' },
  { src: pancit, alt: 'Pancit topped with crispy pork' },
  { src: dishPhotos['Sizzling Beef Caldereta'], alt: 'Sizzling beef caldereta' },
]

export default function HeroSlides() {
  const [index, setIndex] = useState(0)
  function move(step) {
    setIndex(current => (current + step + slides.length) % slides.length)
  }
  const slideshow = useSlideshow(() => move(1), 4000, index)
  const swipe = useSwipe(move)

  return (
    <div className="hero-slides" role="group" aria-roledescription="carousel"
      aria-label="Jofrez dishes" {...slideshow.containerProps} {...swipe}>
      {slides.map((slide, i) => (
        <Image key={slide.alt} src={slide.src} alt={slide.alt}
          aria-hidden={i !== index} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'low'} />
      ))}
      <div className="slide-controls">
        {slides.map((slide, i) => (
          <button key={slide.alt} className="slide-dot" aria-label={'Show ' + slide.alt}
            aria-current={index === i} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  )
}
