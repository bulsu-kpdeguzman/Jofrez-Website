'use client'

import Link from 'next/link'
import { categoryPath } from '../data/navigation'
import { normalize } from '../data/normalize'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import categories from '../data/menu.json'
import { dishPhotos } from '../data/dishPhotos'
import { describeDish } from '../data/dishDescriptions'
import { PhotoViewer } from './PhotoGrid'
import DishVisual from './DishVisual'
import './MenuPage.css'

const menu = categories.map(({ name, serves, items }) => ({
  name,
  serves,
  dishes: items.map(alt => ({
    alt, src: dishPhotos[alt], category: name, serves, description: describeDish(alt, name),
  })),
}))

function CategoryStrip({ value, search }) {
  const row = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  useEffect(() => {
    const strip = row.current
    function measure() {
      setEdges({ start: strip.scrollLeft < 2, end: strip.scrollWidth - strip.clientWidth - strip.scrollLeft < 2 })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(strip)
    strip.addEventListener('scroll', measure)
    return () => {
      observer.disconnect()
      strip.removeEventListener('scroll', measure)
    }
  }, [])

  useEffect(() => {
    const strip = row.current
    const active = strip.querySelector('[aria-current="page"]')
    strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2
  }, [value])

  function shift(direction) {
    row.current.scrollBy({ left: direction * row.current.clientWidth * 0.8 })
  }

  return (
    <div className="categories" role="group" aria-label="Filter by category">
      <button className="icon" aria-label="Previous categories" disabled={edges.start} onClick={() => shift(-1)}>
        <ChevronLeft size={20} />
      </button>
      <div ref={row} className="category-strip">
        {[null, ...categories].map(group => (
          <Link key={group?.slug ?? 'all'} prefetch={false}
            aria-current={value === (group?.name ?? '') ? 'page' : undefined}
            href={categoryPath(group) + (search ? '?q=' + encodeURIComponent(search) : '')}>
            {group?.name ?? 'All dishes'}
          </Link>
        ))}
      </div>
      <button className="icon" aria-label="More categories" disabled={edges.end} onClick={() => shift(1)}>
        <ChevronRight size={20} />
      </button>
    </div>
  )
}

// Static pages render their whole category. Restore any shared query after hydration.
function subscribe(notify) {
  window.addEventListener('popstate', notify)
  window.addEventListener('menu-search', notify)
  return () => {
    window.removeEventListener('popstate', notify)
    window.removeEventListener('menu-search', notify)
  }
}

function readSearch() {
  return new URLSearchParams(window.location.search).get('q') || ''
}

export default function MenuPage({ orderUrl, category = '' }) {
  const viewer = useRef(null)
  const input = useRef(null)
  const search = useSyncExternalStore(subscribe, readSearch, () => '')
  const terms = normalize(search).split(' ')
  const results = menu.filter(group => !category || group.name === category)
    .map(group => ({
      ...group,
      dishes: group.dishes.filter(dish => {
        const text = normalize(dish.alt + ' ' + dish.description)
        return terms.every(term => text.includes(term))
      }),
    }))
    .filter(group => group.dishes.length)
  const dishes = results.flatMap(group => group.dishes)

  function filter(nextSearch) {
    const url = new URL(window.location.href)
    if (nextSearch) url.searchParams.set('q', nextSearch)
    else url.searchParams.delete('q')
    window.history.replaceState(null, '', url)
    window.dispatchEvent(new Event('menu-search'))
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div className="menu-page">
      <div className="menu-heading wrap">
        <h1>{category || 'Our menu'}</h1>
        <span role="status">{dishes.length} {dishes.length === 1 ? 'dish' : 'dishes'}</span>
        <div className="dish-search">
          <Search size={20} aria-hidden="true" />
          <input ref={input} type="search" aria-label="Search dishes" placeholder="Search dishes"
            value={search} onChange={event => filter(event.target.value)} />
          {search && <button className="icon" aria-label="Clear search" onClick={() => {
            filter('')
            input.current.focus()
          }}><X size={19} /></button>}
        </div>
      </div>
      <div className="menu-filter">
        <div className="wrap">
          <CategoryStrip value={category} search={search} />
        </div>
      </div>
      <div className="menu-results wrap">
        {!dishes.length && (
          <div className="empty-menu">
            <h2>No dishes found</h2>
            <Link className="button" href="/menu/">Show all dishes</Link>
          </div>
        )}
        {results.map(group => (
          <section key={group.name}>
            <div className="category-title">
              <h2>{category ? 'Dishes' : group.name}</h2>
              {group.serves && <span>Serves {group.serves}</span>}
            </div>
            <ul className="dish-grid">
              {group.dishes.map(dish => (
                <li key={dish.alt}>
                  <button className="dish-card" aria-haspopup="dialog"
                    onClick={() => viewer.current.open(dishes.indexOf(dish))}>
                    <span className="dish-cover"><DishVisual dish={dish} thumbnail /></span>
                    <span className="dish-info">
                      <strong>{dish.alt}</strong>
                      <span>{dish.description}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <PhotoViewer ref={viewer} photos={dishes} label="Dish details" orderUrl={orderUrl} />
    </div>
  )
}
