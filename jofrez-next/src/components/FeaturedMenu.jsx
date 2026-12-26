import Link from 'next/link'
import PhotoGrid from './PhotoGrid'
import { dishPhotos } from '../data/dishPhotos'

function photoFor(name) {
  return { src: dishPhotos[name], alt: name }
}

const featured = ['Papaitan', 'Pork Dinakdakan', 'Tokwa’t Baboy'].map(photoFor)

export default function FeaturedMenu() {
  return (
    <section id="menu" aria-labelledby="featured-title">
      <div className="wrap">
        <p className="eyebrow">On the menu</p>
        <h2 id="featured-title">Featured dishes</h2>
        <PhotoGrid photos={featured} label="Featured dishes" />
        <Link className="button full-menu" href="/menu/" prefetch={false}>View Full Menu</Link>
      </div>
    </section>
  )
}
