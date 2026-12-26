import { notFound } from 'next/navigation'
import MenuPage from '../../../components/MenuPage'
import SitePage from '../../../components/SitePage'
import { pageMetadata } from '../../../components/Seo'
import { categoryPath } from '../../../data/navigation'
import { dishPhotos } from '../../../data/dishPhotos'
import categories from '../../../data/menu.json'
import { facebook } from '../../../data/contact'

export const dynamicParams = false

export function generateStaticParams() {
  return categories.map(group => ({ category: group.slug }))
}

async function groupFor(params) {
  const { category } = await params
  return categories.find(group => group.slug === category) ?? notFound()
}

export async function generateMetadata({ params }) {
  const group = await groupFor(params)
  const samples = group.items.slice(0, 3).join(', ')
  return pageMetadata(
    categoryPath(group),
    group.name + ' | Jofrez Food House Menu',
    'Explore ' + group.name + ' at Jofrez Food House in Navotas and Caloocan. On the menu — ' + samples + '.',
    group.items.map(name => dishPhotos[name]).find(Boolean)
  )
}

export default async function Category({ params }) {
  const group = await groupFor(params)
  return <SitePage page="menu"><MenuPage orderUrl={facebook} category={group.name} /></SitePage>
}
