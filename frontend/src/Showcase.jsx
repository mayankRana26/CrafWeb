import { ProductArt } from './ProductArt.jsx'
import { useEffect, useState, useRef } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  GraduationCap,
  Globe2,
  Boxes,
  BrainCircuit,
  Smartphone,
  PenTool,
  Search,
  MountainSnow,
  Waypoints,
  Hotel,
  Flower2,
  PackageOpen,
  ChartNoAxesCombined,
  Network,
  CodeXml,
  MapPin,
  Star,
  Layers,
} from 'lucide-react'
import { ShoppingCart, Megaphone, Check, Phone } from 'lucide-react'
import { services } from '../../shared/catalog.js'
import { api } from './api.js'
const productIcons = [Waypoints, MountainSnow, Hotel, Flower2, PackageOpen]
const serviceIcons = [
  Globe2,
  Boxes,
  BrainCircuit,
  Smartphone,
  PenTool,
  Search,
  GraduationCap,
  Network,
  Megaphone,
]
const courseIcons = [CodeXml, BrainCircuit, Network, ChartNoAxesCombined]
export function SectionHeading({ tag, title, link, label }) {
  return (
    <div className="sectionhead">
      <div>
        <div className="eyebrow">{tag}</div>
        <h2>{title}</h2>
      </div>
      {link && (
        <a className="textlink" href={link}>
          {label}
          <ArrowRight size={18} />
        </a>
      )}
    </div>
  )
}
export function Hero({ products }) {
  const art = useRef(null)
  useEffect(() => {
    if (
      matchMedia('(prefers-reduced-motion: reduce), (max-width: 760px)').matches
    )
      return
    let ctx,
      stopped = false
    import('gsap').then(({ gsap }) => {
      if (!stopped)
        ctx = gsap.context(() =>
          gsap.to(art.current, {
            rotation: 5,
            y: -12,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            duration: 6,
          }),
        )
    })
    return () => {
      stopped = true
      ctx?.revert()
    }
  }, [])
  return (
    <>
      <section className="herobg">
        <div className="wrap hero">
          <div className="heroCopy">
            <div className="location">
              <MapPin size={15} /> Srinagar Garhwal, Uttarakhand
            </div>
            <h1>
              We build software.
              <br />
              <span>We teach code.</span>
            </h1>
            <p>
              Website and app development for local businesses. Learn full stack
              development, AI, machine learning and data science in Srinagar
              Garhwal.
            </p>
            <div className="row">
              <a className="btn" href="/contact">
                Start a project <ArrowUpRight size={19} />
              </a>
              <a className="btn outline" href="/academy">
                <GraduationCap size={20} /> Explore courses
              </a>
            </div>
          </div>
          <div className="art" aria-hidden="true">
            <div className="artgrid" />
            <div className="ellipse" />
            <img
              ref={art}
              src="/knot.webp"
              srcSet="/knot-small.webp 660w, /knot.webp 1250w"
              sizes="(max-width:760px) 85vw, 48vw"
              width="1250"
              height="1250"
              fetchPriority="high"
              alt=""
            />
            <i>+</i>
            <i>+</i>
            <i>+</i>
            <i>+</i>
          </div>
        </div>
      </section>
      {products.length > 0 && (
        <section className="brands">
          <div className="wrap">
            <div className="smallcaps">Selected work</div>
          </div>
          <div className="logoloop">
            <div className="track">
              {[...products, ...products].map((p, i) => {
                const x = productInfo[p.name] || {}
                return (
                  <a
                    className="logocard"
                    href="/products"
                    key={i}
                    aria-hidden={i >= products.length ? true : undefined}
                    tabIndex={i >= products.length ? -1 : undefined}
                  >
                    <span style={{ background: x.bg || '#0a0a0a' }}>
                      {x.logo && (
                        <img
                          src={x.logo}
                          alt={p.name + ' logo'}
                          height="84"
                          loading="lazy"
                        />
                      )}
                    </span>
                    <b>{p.name}</b>
                  </a>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
export function Services({ home = false }) {
  return (
    <section className="wrap blockspace">
      {home ? (
        <SectionHeading
          tag="Our services"
          title="What we build"
          link="/services"
          label="All services"
        />
      ) : (
        <>
          <div className="eyebrow">Services</div>
          <h1>
            What we build<span>.</span>
          </h1>
          <p className="intro">
            From a first website to software that manages daily operations, work
            directly with our team in Srinagar Garhwal.
          </p>
        </>
      )}
      <div className="cards">
        {services.slice(0, home ? 3 : services.length).map((v, i) => {
          const Icon = serviceIcons[i]
          return (
            <a className="panel card" key={v.slug} href={'/services/' + v.slug}>
              <div className="between">
                <div className="tile">
                  <Icon />
                </div>
                <ArrowUpRight size={21} />
              </div>
              <h3>{v.title}</h3>
              <p>{v.summary}</p>
            </a>
          )
        })}
      </div>
    </section>
  )
}
const productInfo = {
  UKYRO: {
    logo: '/products/ukyro.webp',
    bg: '#fff',
    tags: ['Web app', 'Android', 'Payments'],
    points: [
      'Drivers publish trips and available seats',
      'Passengers search a route and pick a seat',
      'Online payment and booking confirmation',
    ],
  },
  'Kridha Tour and Travels': {
    logo: '/products/kridha.webp',
    bg: '#0a0a0a',
    tags: ['Travel website', 'Itineraries', 'Enquiries'],
    points: [
      'Destination and Char Dham tour catalogue',
      'Day-wise itineraries and inclusions',
      'Group enquiry and WhatsApp booking request',
    ],
  },
  'Virasat Hotel': {
    logo: '/products/virasat.webp',
    bg: '#000',
    tags: ['Hotel website', 'Menu', 'Bookings'],
    points: [
      'Room gallery with clear details',
      'Restaurant food menu on every screen size',
      'Booking request sent straight to the hotel',
    ],
  },
  'Divine Kalptaru': {
    logo: '/products/kalptaru.webp',
    bg: '#fff',
    tags: ['Yoga school', 'Programmes', 'Instructors'],
    points: [
      'Compare yoga programmes and durations',
      'Instructor profiles for students',
      'Simple enquiry and admission form',
    ],
  },
  Rentify: {
    logo: '/products/rentify.svg',
    bg: '#0a0a0a',
    tags: ['Marketplace', 'Rent & sell', 'Listings'],
    points: [
      'List items for sale or rent with photos',
      'Browse availability and filter listings',
      'Manage buyer and renter enquiries',
    ],
  },
}
export function Products({ products }) {
  return (
    <section className="wrap blockspace">
      <div className="eyebrow">Selected work</div>
      <h1>
        Our products<span>.</span>
      </h1>
      <p className="intro">
        Platforms we have built for mobility, travel, hospitality, wellness and
        marketplaces in Uttarakhand. Each one started as a real business
        problem.
      </p>
      <div className="workgrid prod">
        {products.map((p, i) => {
          const x = productInfo[p.name] || {}
          const logo = x.logo || p.image
          return (
            <article id={p.study?.id} className="work panel pcard" key={p._id}>
              <div className="plogo" style={{ background: x.bg || '#0a0a0a' }}>
                {logo ? (
                  <img
                    src={logo}
                    alt={p.name + ' logo'}
                    loading={i < 2 ? 'eager' : 'lazy'}
                  />
                ) : (
                  <ProductArt name={p.name} />
                )}
              </div>
              <div>
                <div className="eyebrow">{p.category}</div>
                <h2>{p.name}</h2>
                <p>{p.summary}</p>
                {p.study && (
                  <details className="project-note">
                    <summary>How the project works</summary>
                    <p>{p.study.challenge}</p>
                    <p>{p.study.solution}</p>
                    <a
                      className="textlink"
                      href={'/services/' + p.study.service}
                    >
                      Explore this service <ArrowUpRight size={16} />
                    </a>
                  </details>
                )}
                {x.points && (
                  <ul className="modules">
                    {x.points.map((t) => (
                      <li key={t}>
                        <Check />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {x.tags && (
                  <div className="tagrow">
                    {x.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                )}
                <a
                  className="textlink"
                  href={
                    '/contact?service=' +
                    (p.study?.service || 'custom-software')
                  }
                >
                  Build something similar <ArrowUpRight size={17} />
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
export function ServiceCart({ s }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  const [instant, setInstant] = useState(false)
  const [sel, setSel] = useState(() => new Set(services.map((v) => v.slug)))
  useEffect(() => {
    const el = ref.current
    try {
      const seen = JSON.parse(sessionStorage.getItem('cw-fly-seen') || '[]')
      if (seen.includes(location.pathname))
        return (setInstant(true), setOn(true))
    } catch {}
    if (!el || !('IntersectionObserver' in window)) return setOn(true)
    const o = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setOn(true), o.disconnect()),
      { threshold: 0.2 },
    )
    o.observe(el)
    return () => o.disconnect()
  }, [])
  const dirs = [
    ['-110vw', '0px'],
    ['110vw', '0px'],
    ['0px', '-70vh'],
    ['0px', '70vh'],
  ]
  const toggle = (slug) =>
    setSel((p) => {
      const n = new Set(p)
      n.has(slug) ? n.delete(slug) : n.add(slug)
      return n
    })
  const chosen = services.filter((v) => sel.has(v.slug))
  const text =
    'Hi CrafWeb, I want a quote for: ' +
    (chosen.map((v) => v.title).join(', ') || 'a project')
  const base = 'https://wa.me/' + (s?.phone || '').replace(/\D/g, '')
  return (
    <section className="wrap blockspace cartsec" ref={ref}>
      <div className="eyebrow">Plan your project</div>
      <h2>Your services cart</h2>
      <p className="intro">
        Keep what you need, remove the rest, then send us the list for a quote.
      </p>
      <div
        className={
          'cartbox panel' + (on ? ' in' : '') + (instant ? ' instant' : '')
        }
      >
        <div className="carthead">
          <ShoppingCart size={26} />
          <b>{chosen.length} selected</b>
        </div>
        <div className="chips">
          {services.map((v, i) => {
            const d = dirs[i % 4]
            return (
              <button
                key={v.slug}
                className={'chip' + (sel.has(v.slug) ? ' sel' : '')}
                style={{ '--fx': d[0], '--fy': d[1], '--d': i * 110 + 'ms' }}
                onClick={() => toggle(v.slug)}
                aria-pressed={sel.has(v.slug)}
              >
                {sel.has(v.slug) && <Check size={15} />}
                {v.title}
              </button>
            )
          })}
        </div>
        <div className="cartfoot">
          <a className="btn" href={base + '?text=' + encodeURIComponent(text)}>
            Get a quote on WhatsApp <ArrowUpRight size={18} />
          </a>
          <a
            className="textlink"
            href={'/contact?service=' + (chosen[0]?.slug || '')}
          >
            Or use the contact form
          </a>
        </div>
      </div>
    </section>
  )
}
export function Academy({ courses, home = false }) {
  return (
    <section className="tint">
      <div className="wrap blockspace">
        {home ? (
          <SectionHeading
            tag="Coding academy"
            title="Choose a course"
            link="/academy"
            label="Explore the academy"
          />
        ) : (
          <>
            <div className="eyebrow">Srinagar Garhwal · Uttarakhand</div>
            <h1>
              CrafWeb <span>Coding Academy</span>
            </h1>
            <p className="intro">
              Join in-person coding classes in Srinagar Garhwal. Compare fees
              and syllabuses, then open a course to try a sample project.
            </p>
          </>
        )}
        <div className="coursegrid">
          {courses.map((c, i) => {
            const Icon = courseIcons[i] || CodeXml
            return (
              <a
                className="panel classcard"
                href={'/academy/' + c.slug}
                key={c.slug}
              >
                <img
                  className="cover"
                  src={c.image || '/courses/' + c.slug + '.webp'}
                  alt={c.title + ' course in Srinagar Garhwal'}
                  loading="lazy"
                  width="1200"
                  height="630"
                />
                <h3>{c.title}</h3>
                <p>{c.summary}</p>
                <div className="between">
                  <span>
                    {c.duration}
                    {c.fees ? ' · ' + c.fees : ''}
                  </span>
                  <ArrowUpRight size={18} />
                </div>
              </a>
            )
          })}
        </div>
        {!courses.length && <p>Contact us for the next batch.</p>}
      </div>
    </section>
  )
}
export function Reviews({ s, reviews, liveReviews, home = false }) {
  const [data, set] = useState({ items: reviews })
  useEffect(() => {
    if (liveReviews)
      api('google-reviews')
        .then(set)
        .catch(() => {})
  }, [liveReviews])
  if (!data.items.length && home) return null
  return (
    <section className="wrap blockspace reviews">
      {home ? (
        <SectionHeading
          tag="Google reviews"
          title="In our clients’ words"
          link="/reviews"
          label="All reviews"
        />
      ) : (
        <>
          <div className="eyebrow">Client feedback</div>
          <h1>
            Google reviews<span>.</span>
          </h1>
        </>
      )}
      <div className="reviewgrid">
        {data.items.slice(0, home ? 3 : undefined).map((r, i) => (
          <figure className="panel review" key={i}>
            <div className="between">
              <div className="stars" aria-label={r.rating + ' out of 5 stars'}>
                {Array.from({ length: Number(r.rating) }, (_, i) => (
                  <Star size={18} fill="currentColor" key={i} />
                ))}
              </div>
              <a className="mapbrand" href={r.source}>
                Google Maps
              </a>
            </div>
            <blockquote>“{r.text}”</blockquote>
            <figcaption className="between">
              <a className="row" href={r.profile || r.source}>
                {r.photo && <img alt="" width={36} height={36} src={r.photo} />}
                {r.name}
              </a>
              <a className="textlink" href={r.source}>
                {data.live ? 'View on Google' : 'Review excerpt'}{' '}
                <ArrowUpRight size={16} />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
      {data.live && (
        <p>
          Google Maps · Sorted by relevance{' '}
          {data.attributions.map((a, i) => (
            <a key={i} href={a.providerUri}>
              {a.provider}
            </a>
          ))}
        </p>
      )}
      {!home && (
        <div className="row mt-8">
          <a href={s.maps} className="btn outline">
            View Google Maps <ArrowUpRight size={16} />
          </a>
          <a href={s.reviewLink || s.maps} className="btn">
            Write a review <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </section>
  )
}
