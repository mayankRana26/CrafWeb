import { ArrowUpRight, MapPin, Phone, BookOpen } from 'lucide-react'

function Visit({ s, academy }) {
  return (
    <div className="visit">
      <div>
        <div className="eyebrow">Srinagar Garhwal · Uttarakhand</div>
        <h2>{academy ? 'Visit the coding academy' : 'Meet the team'}</h2>
        <p>{s.address}</p>
      </div>
      <div className="visitlinks">
        <a className="btn" href={'tel:' + s.phone.replace(/[^+0-9]/g, '')}>
          <Phone size={17} /> {s.phone}
        </a>
        <a className="textlink" href={s.maps}>
          <MapPin size={18} /> Get directions
        </a>
      </div>
    </div>
  )
}
function Reading({ post }) {
  if (!post) return null
  return (
    <a className="guide-link" href={'/blog/' + post.slug}>
      <BookOpen size={20} />
      <span lang={/[\u0900-\u097F]/.test(post.title) ? 'hi' : 'en'}>
        {post.title}
      </span>
      <ArrowUpRight size={18} />
    </a>
  )
}
export function LocalGuide({ guide, course, related, example, reading, s }) {
  if (!guide) return null
  return (
    <section className="wrap localguide">
      <div className="guide-grid">
        <div>
          <div className="eyebrow">
            {course ? 'Practice project' : 'How we work'}
          </div>
          <h2>{guide.headline}</h2>
          <p className="intro">{guide.intro}</p>
        </div>
        <ol className="guide-steps">
          {guide.steps.map(([title, detail], i) => (
            <li key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {example && (
        <aside className="field-note">
          <div>
            <div className="eyebrow">Project spotlight</div>
            <h2>{example.name}</h2>
            <a href={'/products#' + example.id} className="textlink">
              See the project <ArrowUpRight size={17} />
            </a>
          </div>
          <div>
            <p>
              <strong>The challenge</strong> {example.challenge}
            </p>
            <p>
              <strong>The solution</strong> {example.solution}
            </p>
          </div>
        </aside>
      )}
      <div className="guide-grid questions">
        <div>
          <div className="eyebrow">
            {course ? 'Admissions' : 'Project planning'}
          </div>
          <h2>{course ? 'Before you join' : 'Before you request a quote'}</h2>
          {course ? (
            <a className="textlink" href="#enquire">
              Ask about the next batch <ArrowUpRight size={17} />
            </a>
          ) : (
            <div className="related-links">
              {related?.map((v) => (
                <a key={v.slug} href={'/services/' + v.slug}>
                  {v.title} <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="faqs">
          {course ? (
            <details open>
              <summary>How long is the course and what does it cost?</summary>
              <p>
                {[course.title, course.duration, course.fees]
                  .filter(Boolean)
                  .join(' · ')}
                . Contact the academy for batch timings and{' '}
                {course.fees ? 'payment options' : 'current fees'}.
              </p>
            </details>
          ) : (
            <details open>
              <summary>What affects the price?</summary>
              <p>{guide.quote}</p>
            </details>
          )}
          <details lang="hi">
            <summary>{guide.question}</summary>
            <p>{guide.answer}</p>
          </details>
          <Reading post={reading} />
        </div>
      </div>
      <Visit s={s} academy={!!course} />
    </section>
  )
}
export function AcademyVisit({ s, reading }) {
  return (
    <section className="wrap localguide">
      <div className="guide-grid questions">
        <div>
          <div className="eyebrow">Course guide</div>
          <h2>Which course fits your goals?</h2>
        </div>
        <div>
          <p>
            Want to build a website? Start with full stack development. If you
            enjoy exploring spreadsheets, try data science. Choose machine
            learning to test predictions or AI to build tools that work with
            language.
          </p>
          <Reading post={reading} />
        </div>
      </div>
      <Visit s={s} academy />
    </section>
  )
}
