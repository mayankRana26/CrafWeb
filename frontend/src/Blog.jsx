import { useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { SectionHeading } from './Showcase.jsx'
import { CodeXml, BrainCircuit, Hotel, PenLine } from 'lucide-react'
function PostArt({ category }) {
  const Icon =
    new Map([
      ['Web design', Hotel],
      ['Coding academy', CodeXml],
      ['Course guide', BrainCircuit],
    ]).get(category) || PenLine
  return (
    <div
      className={
        'postart ' +
        (category === 'Web design'
          ? 'design1'
          : category === 'Coding academy'
            ? 'design4'
            : '')
      }
    >
      <Icon size={68} strokeWidth={1.5} />
    </div>
  )
}
const date = (d) =>
  new Date(d).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  })
export function Blog({ blogs, home = false, related = false }) {
  const [term, search] = useState(''),
    [category, set] = useState('')
  const visible = blogs.filter(
    (b) =>
      (!category || b.category === category) &&
      [b.title, b.summary, b.author]
        .join(' ')
        .toLowerCase()
        .includes(term.toLowerCase()),
  )
  if (!blogs.length && (home || related)) return null
  return (
    <section className="wrap blockspace">
      {home || related ? (
        <SectionHeading
          tag="Blog"
          title={related ? 'Keep reading' : 'From the studio'}
          link="/blog"
          label="All posts"
        />
      ) : (
        <>
          <div className="eyebrow">CrafWeb blog</div>
          <h1>
            From the studio<span>.</span>
          </h1>
          {blogs.length > 0 && (
            <div className="row filters">
              <label>
                <Search size={19} />
                <input
                  aria-label="Search articles"
                  placeholder="Search articles"
                  value={term}
                  onChange={(e) => search(e.target.value)}
                />
              </label>
              <select
                aria-label="Filter by category"
                onChange={(e) => set(e.target.value)}
              >
                <option value="">All categories</option>
                {[...new Set(blogs.map((b) => b.category))].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          )}
        </>
      )}
      <div className="cards">
        {visible.map((b) => (
          <a key={b._id} className="panel card" href={'/blog/' + b.slug}>
            {b.image ? (
              <img className="cover" src={b.image} alt="" />
            ) : (
              <PostArt category={b.category} />
            )}
            <div className="smallcaps">
              {b.category} · {date(b.publishedAt)}
            </div>
            <h3 lang={b.language}>{b.title}</h3>
            <p lang={b.language}>{b.summary}</p>
            <div className="textlink">
              Read article <ArrowRight size={17} />
            </div>
          </a>
        ))}
      </div>
      {!visible.length && (
        <div className="empty">
          {blogs.length
            ? 'No posts match your search.'
            : 'No posts published yet. Explore our services and courses while we prepare our first article.'}
        </div>
      )}
    </section>
  )
}
export function Article({ post: b, blogs }) {
  return (
    <>
      <article className="wrap reading blockspace">
        <a className="eyebrow" href="/blog">
          ← Blog / {b.category}
        </a>
        <h1 lang={b.language}>{b.title}</h1>
        <div className="byline">
          {b.author} · {date(b.publishedAt)} · {b.minutes} min read
        </div>
        <p lang={b.language} className="intro">
          {b.summary}
        </p>
        {b.image && <img className="cover" src={b.image} alt="" />}
        <div
          lang={b.language}
          className="prose"
          dangerouslySetInnerHTML={{ __html: b.html }}
        />
      </article>
      <Blog blogs={blogs} related />
    </>
  )
}
