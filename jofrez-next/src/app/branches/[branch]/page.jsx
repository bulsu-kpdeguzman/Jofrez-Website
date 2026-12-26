import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Branch } from '../../../components/About'
import SitePage from '../../../components/SitePage'
import { pageMetadata, RestaurantData } from '../../../components/Seo'
import { branches } from '../../../data/branches'
import { branchPath } from '../../../data/navigation'
import { phone, phoneLabel } from '../../../data/contact'
import './branch.css'

export const dynamicParams = false

export function generateStaticParams() {
  return branches.map(location => ({ branch: location.slug }))
}

async function locationFor(params) {
  const { branch } = await params
  return branches.find(location => location.slug === branch) ?? notFound()
}

export async function generateMetadata({ params }) {
  const location = await locationFor(params)
  return pageMetadata(
    branchPath(location),
    'Jofrez Food House ' + location.name + ' | Filipino Food in ' + location.city,
    'Visit Jofrez Food House at ' + location.address + '. ' + location.details
  )
}

export default async function Location({ params }) {
  const location = await locationFor(params)
  const other = branches.find(item => item.slug !== location.slug)
  return (
    <SitePage page="about">
      <RestaurantData locations={[location]} />
      <div className="wrap location-page">
        <div>
          <p className="eyebrow">Jofrez Food House</p>
          <h1>{location.name}</h1>
          <p>Filipino meals in {location.city}, Metro Manila.</p>
          <p>{location.alwaysOpen ? 'Drop in any time for dine-in or takeout.' : 'Please call ahead to confirm opening hours.'}</p>
          <div className="location-links">
            <Link className="button" href="/menu/" prefetch={false}>View menu</Link>
            <a href={phone}>Call {phoneLabel}</a>
          </div>
          {other && <Link className="other-branch" href={branchPath(other)}>Visit our {other.name} branch →</Link>}
        </div>
        <Branch branch={location} standalone />
      </div>
    </SitePage>
  )
}
