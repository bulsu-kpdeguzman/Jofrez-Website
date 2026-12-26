import './Reviews.css'

const reviewsUrl = 'https://search.google.com/local/reviews?placeid=ChIJ4zbya7G1lzMRYG1qvMTTqsU'

// Manually selected excerpts from the Navotas listing, not an aggregate rating.
const excerpts = [
  {
    author: 'Jedidia Sanchez',
    stars: 5,
    text: '…worth the price for the taste and amount of serving is super sulit talaga…',
  },
  {
    author: 'Daniel Gutierrez',
    stars: 5,
    text: 'The staffs are courteous and kind.',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title">
      <div className="wrap reviews-layout">
        <div className="reviews-heading">
          <p className="eyebrow">Navotas branch</p>
          <h2 id="reviews-title">What guests say</h2>
          <p>Selected Google Maps reviews</p>
          <a href={reviewsUrl} target="_blank" rel="noopener noreferrer">
            Read reviews on Google <span aria-hidden="true">↗</span>
          </a>
        </div>
        {excerpts.map(({ author, stars, text }) => (
          <figure className="review" key={author}>
            <span className="stars" role="img" aria-label={`${stars} out of 5 stars`}>
              {'★'.repeat(stars)}
            </span>
            <blockquote cite={reviewsUrl}>“{text}”</blockquote>
            <figcaption>{author}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
