'use client'

import Image from 'next/image'
import DishVisual from './DishVisual'
import useSwipe from './useSwipe'
import { useImperativeHandle, useRef, useState } from 'react'

export function PhotoViewer({ ref, photos, label, onDismiss, orderUrl }) {
  const dialog = useRef(null)
  const [index, setIndex] = useState(null)
  const photo = photos[index]

  useImperativeHandle(ref, () => ({
    open(i) {
      setIndex(i)
      dialog.current.showModal()
    },
  }), [])

  function move(step) {
    setIndex(current => (current + step + photos.length) % photos.length)
  }

  const swipe = useSwipe(move)

  function handleKeys(event) {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  function handleClose() {
    onDismiss?.(index)
    setIndex(null)
  }

  return (
    <dialog ref={dialog} className={orderUrl ? 'viewer dish-viewer' : 'viewer'} aria-label={label} closedBy="any"
      onClose={handleClose} onKeyDown={handleKeys}>
      <div className="viewer-stage" {...swipe}>{photo && <DishVisual dish={photo} />}</div>
      <div className="viewer-controls">
        <span aria-live="polite">{orderUrl ? (index + 1) + ' / ' + photos.length : photo?.alt}</span>
        {photos.length > 1 && (
          <>
            <button className="icon" aria-label={orderUrl ? 'Previous dish' : 'Previous photo'} onClick={() => move(-1)}>←</button>
            <button className="icon" aria-label={orderUrl ? 'Next dish' : 'Next photo'} onClick={() => move(1)}>→</button>
          </>
        )}
        <button className="icon" aria-label={orderUrl ? 'Close dish details' : 'Close gallery'} onClick={() => dialog.current.close()}>×</button>
      </div>
      {orderUrl && photo && (
        <div className="viewer-details">
          <div aria-live="polite">
            <span>{photo.category}{photo.serves && ' · Serves ' + photo.serves}</span>
            <h2>{photo.alt}</h2>
            <p>{photo.description}</p>
          </div>
          <a className="button" href={orderUrl}>Order on Facebook ↗</a>
        </div>
      )}
    </dialog>
  )
}

export default function PhotoGrid({ photos, label }) {
  const viewer = useRef(null)

  return (
    <>
      <div className="grid">
        {photos.map((photo, i) => (
          <button className="thumbnail" key={photo.alt} aria-haspopup="dialog"
            onClick={() => viewer.current.open(i)}>
            <Image src={photo.src} alt={photo.alt} loading="lazy" />
          </button>
        ))}
      </div>
      <PhotoViewer ref={viewer} photos={photos} label={label} />
    </>
  )
}
