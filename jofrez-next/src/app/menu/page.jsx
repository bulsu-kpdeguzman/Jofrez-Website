import SitePage from '../../components/SitePage'
import MenuPage from '../../components/MenuPage'
import { pageMetadata } from '../../components/Seo'
import { facebook } from '../../data/contact'
import pancit from '../../assets/pancit.webp'

export const metadata = pageMetadata(
  '/menu/',
  'Filipino Food Menu | Jofrez Food House',
  'Explore our menu of sizzling dishes, silog, pancit, rice meals and more. Search for a dish or browse by category before ordering from Jofrez Food House.',
  pancit
)

export default function Menu() {
  return <SitePage page="menu"><MenuPage orderUrl={facebook} /></SitePage>
}
