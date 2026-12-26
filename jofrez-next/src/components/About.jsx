import Link from 'next/link'
import { branchPath } from '../data/navigation'
import { branches, directionsUrl } from '../data/branches'
import './About.css'

export function Branch({ branch, standalone = false }) {
  const { name, address, details, coordinates, mapTitle, reference, referenceLabel } = branch
  const destination = encodeURIComponent(coordinates)

  return (
    <article className="branch">
      <iframe
        title={mapTitle}
        src={`https://www.google.com/maps?q=${destination}&z=18&output=embed`}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <div className="branch-info">
        {standalone ? <h2>Find us</h2> : (
          <h3><Link href={branchPath(branch)} prefetch={false}>{name} <span aria-hidden="true">→</span></Link></h3>
        )}
        <address>{address}</address>
        <p>{details}</p>
        <div className="branch-actions">
          <a className="button" href={directionsUrl(branch)}
            target="_blank" rel="noopener noreferrer" aria-label={`Get directions to ${name}`}>
            Get directions <span aria-hidden="true">↗</span>
          </a>
          <a href={reference} target="_blank" rel="noopener noreferrer"
            aria-label={`${name} – ${referenceLabel}`}>{referenceLabel}</a>
        </div>
      </div>
    </article>
  )
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="wrap">
        <p className="eyebrow">About Jofrez</p>
        <h2 id="about-title">Visit our branches</h2>
        <div className="branch-list">
          {branches.map(branch => <Branch key={branch.name} branch={branch} />)}
        </div>
      </div>
    </section>
  )
}
