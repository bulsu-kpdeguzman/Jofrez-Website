import hero from '../assets/sisig.webp'
import logo from '../assets/jofrez-logo.png'
import { site } from '../data/site'
import { branchPath } from '../data/navigation'
import { facebook, phone } from '../data/contact'

function imageUrl(image) {
  return new URL(image.src, site).href
}

export function pageMetadata(path, title, description, photo = hero) {
  const url = site + path
  const image = imageUrl(photo)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: 'website', siteName: 'Jofrez Food House', locale: 'en_PH',
      images: [{ url: image, width: photo.width, height: photo.height }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

function restaurant(branch) {
  const url = site + branchPath(branch)
  const data = {
    '@type': 'Restaurant',
    '@id': url + '#restaurant',
    name: 'Jofrez Food House – ' + branch.name,
    url,
    telephone: phone.slice(4),
    image: imageUrl(hero),
    logo: imageUrl(logo),
    sameAs: [facebook],
    servesCuisine: 'Filipino',
    hasMenu: site + '/menu/',
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.street,
      addressLocality: branch.city,
      addressRegion: 'Metro Manila',
      addressCountry: 'PH',
    },
  }
  if (branch.alwaysOpen) data.openingHours = 'Mo-Su 00:00-23:59'
  // The Langaray map points to a landmark rather than a verified business pin.
  if (branch.slug === 'navotas') {
    const [latitude, longitude] = branch.coordinates.split(',').map(Number)
    data.geo = { '@type': 'GeoCoordinates', latitude, longitude }
  }
  return data
}

export function RestaurantData({ locations }) {
  const data = { '@context': 'https://schema.org', '@graph': locations.map(restaurant) }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, '\\u003c'),
  }} />
}
