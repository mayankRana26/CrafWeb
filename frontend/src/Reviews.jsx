import { useEffect, useId, useRef, useState } from 'react'
import { ArrowUpRight, Star, ChevronDown, MapPin } from 'lucide-react'
import { api } from './api.js'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const mapsReviews =
  'https://www.google.com/maps/place/CrafWeb+solutions/@30.2233317,78.790553,17z/data=!4m8!3m7!1s0x3909a5d242ac0e49:0x29c2e9310dc95a66!8m2!3d30.2233317!4d78.790553!9m1!1b1!16s%2Fg%2F11_1lp5j_z'
function dateLabel(date, day = false) {
  return new Date(date).toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    month: 'short',
    year: 'numeric',
    ...(day ? { day: 'numeric' } : {}),
  })
}

function Stars({ value }) {
  return (
    <span
      className="review-stars"
      role="img"
      aria-label={value + ' out of 5 stars'}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          size={17}
          fill={i < Math.round(value) ? 'currentColor' : 'none'}
        />
      ))}
    </span>
  )
}

function ReviewCard({ review: r }) {
  const [open, expand] = useState(false)
  const [clipped, clip] = useState(false)
  const [brokenPhoto, hidePhoto] = useState(false)
  const id = useId()
  const quote = useRef(null)
  // Full text stays visible without JavaScript and reachable at any font size.
  useEffect(() => {
    const el = quote.current
    if (!el || open) return
    const measure = () =>
      clip(
        el.scrollHeight > parseFloat(getComputedStyle(el).lineHeight) * 6 + 1,
      )
    measure()
    if (!window.ResizeObserver) return
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [open, r.text])
  return (
    <figure className="review-card">
      <figcaption>
        <a {...external} href={r.profile || r.source} className="review-author">
          {r.photo && !brokenPhoto ? (
            <img
              referrerPolicy="no-referrer"
              loading="lazy"
              src={r.photo}
              alt=""
              width="44"
              height="44"
              onError={() => hidePhoto(true)}
            />
          ) : (
            <span className="review-avatar" aria-hidden="true">
              {Array.from(r.name)[0].toUpperCase()}
            </span>
          )}
          <span>
            <strong>{r.name}</strong>
            {r.date && <time dateTime={r.date}>{dateLabel(r.date)}</time>}
          </span>
        </a>
      </figcaption>
      <Stars value={Number(r.rating)} />
      {r.text && (
        <blockquote
          id={id}
          ref={quote}
          lang={r.language}
          dir="auto"
          cite={r.source}
          className={clipped && !open ? 'review-clamp' : undefined}
        >
          {r.text}
        </blockquote>
      )}
      {clipped && (
        <button
          className="review-toggle"
          type="button"
          aria-controls={id}
          aria-expanded={open}
          onClick={() => expand(!open)}
        >
          {open ? 'Show less' : 'Read more'}{' '}
          <ChevronDown size={15} aria-hidden="true" />
        </button>
      )}
      <a
        className="review-source"
        href={r.source}
        {...external}
        aria-label={'View ' + r.name + '’s review on Google Maps'}
      >
        Google Maps <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </figure>
  )
}

export function Reviews({ s, reviewData, liveReviews, home = false }) {
  const [data, set] = useState(reviewData)
  const section = useRef(null)
  useEffect(() => {
    if (!home || !window.IntersectionObserver) return
    const observer = new IntersectionObserver(([entry]) => {
      entry.target.toggleAttribute('data-in-view', entry.isIntersecting)
    })
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [home])
  useEffect(() => {
    if (!liveReviews) return
    let active = true
    api('google-reviews')
      .then((result) => {
        if (active) set(result)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [liveReviews])
  const Heading = home ? 'h2' : 'h1'
  const href =
    data.maps ||
    (s.placeId === 'ChIJSQ6sQtKlCTkRZlrJDTHpwik' ? mapsReviews : s.maps)
  const items = home ? data.items.slice(0, 3) : data.items
  return (
    <section
      ref={section}
      className="wrap blockspace reviews"
      aria-labelledby="review-heading"
    >
      <div className="review-heading">
        <div>
          <div className="eyebrow">CrafWeb Solutions · Srinagar Garhwal</div>
          <Heading id="review-heading">
            Google reviews<span>.</span>
          </Heading>
        </div>
        <a className="btn" {...external} href={s.reviewLink || s.maps}>
          Write a review <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </div>
      <div className="review-summary">
        {data.rating > 0 && data.count > 0 && (
          <a {...external} href={href}>
            <strong>{Number(data.rating).toFixed(1)}</strong>
            <Stars value={data.rating} />
            <span>
              {data.count} {data.count === 1 ? 'review' : 'reviews'}
            </span>
          </a>
        )}
        {data.checked && (
          <span>
            Checked{' '}
            <time dateTime={data.checked}>{dateLabel(data.checked, true)}</time>
          </span>
        )}
        {data.live && <span>Google Maps · Sorted by relevance</span>}
        {data.attributions?.map((a) => (
          <a
            key={a.providerUri || a.provider}
            href={a.providerUri}
            {...external}
          >
            {a.provider}
          </a>
        ))}
      </div>
      {items.length > 0 && (
        <div className="reviewgrid">
          {items.map((r) => (
            <ReviewCard key={r.source + r.name} review={r} />
          ))}
        </div>
      )}
      <div className="review-actions">
        <a href={href} {...external}>
          <MapPin size={17} aria-hidden="true" /> See all reviews on Google Maps{' '}
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        {home && (
          <a href="/reviews">
            All reviews <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        )}
      </div>
    </section>
  )
}
