import Link from 'next/link'
import SitePage from '../components/SitePage'
import HeroSlides from '../components/HeroSlides'
import FeaturedMenu from '../components/FeaturedMenu'
import Gallery from '../components/Gallery'
import Reviews from '../components/Reviews'
import About from '../components/About'
import { pageMetadata, RestaurantData } from '../components/Seo'
import { branches } from '../data/branches'

export const metadata = pageMetadata(
  '/',
  'Jofrez Food House | Filipino Food in Navotas & Caloocan',
  'Explore Filipino favorites at Jofrez Food House. Browse our menu, find our Navotas and Langaray branches and get directions or contact us to order.'
)

export default function Home() {
  return (
    <SitePage page="home">
      <RestaurantData locations={branches} />
      <section className="hero wrap" aria-labelledby="headline">
        <div className="hero-copy">
          <h1 id="headline" lang="pam">Mekeni <span>Mangan</span></h1>
          <p>Freshly cooked Filipino meals in Navotas and Caloocan.</p>
          <Link className="button" href="/menu/" prefetch={false}>View Menu <span aria-hidden="true">→</span></Link>
        </div>
        <HeroSlides />
      </section>
      <FeaturedMenu />
      <Gallery />
      <Reviews />
      <About />
    </SitePage>
  )
}
