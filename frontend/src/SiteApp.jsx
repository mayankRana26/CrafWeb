import { ArrowUpRight, Check, Download } from 'lucide-react'
import { Header, Footer } from './Nav.jsx'
import { Contact, Enquiry, Careers } from './Forms.jsx'
import {
  Hero,
  Products,
  Services,
  ServiceCart,
  Academy,
  Reviews,
  SectionHeading,
} from './Showcase.jsx'
import { Blog, Article } from './Blog.jsx'
function Course({ course: c }) {
  return (
    <section className="wrap blockspace split">
      <div>
        <a className="eyebrow" href="/academy">
          ← Coding academy
        </a>
        <h1>
          {c.title}
          <span>.</span>
        </h1>
        <h4>
          {c.duration} · {c.fees}
        </h4>
        <p className="intro">{c.summary}</p>
        <img className="cover" src={c.image || '/courses/' + c.slug + '.webp'} alt={c.title} />
        <h3>Course syllabus</h3>
        <ol className="modules">
          {c.syllabus
            .split('\n')
            .filter(Boolean)
            .map((v, i) => (
              <li key={i}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {v}
              </li>
            ))}
        </ol>
        <h3>Projects and career paths</h3>
        <p>{c.outcomes}</p>
        {c.certificate && (
          <p className="row">
            <Check size={17} />
            {c.certificate}
          </p>
        )}
        <a
          className="textlink"
          href={c.brochure || '/brochure/' + c.slug + '.pdf'}
        >
          <Download size={18} />
          Download brochure
        </a>
      </div>
      <Enquiry course={c} />
    </section>
  )
}
function Service({ service: v }) {
  return (
    <section className="wrap blockspace split">
      <div>
        <a className="eyebrow" href="/services">
          ← Services
        </a>
        <h1>
          {v.title}
          <span>.</span>
        </h1>
        <p className="intro">{v.summary}</p>
        <p>{v.detail}</p>
        <a className="btn" href={'/contact?service=' + v.slug}>
          Discuss this project <ArrowUpRight size={19} />
        </a>
      </div>
      <div className="panel">
        <img
            className="cover"
            src={'/' + v.slug + '.webp'}
            alt={v.title + ' by CrafWeb, Srinagar Garhwal'}
            width="900"
            height="900"
          />
        <h3>What we offer</h3>
        <ul className="modules">
          {v.features.map((f) => (
            <li key={f}>
              <Check />
              {f}
            </li>
          ))}
        </ul>
        <p>
          We’ll agree on features, delivery milestones and cost before work
          begins.
        </p>
      </div>
    </section>
  )
}
function About({ s, team }) {
  return (
    <section className="wrap blockspace">
      <div className="split">
        <div>
          <div className="eyebrow">About CrafWeb</div>
          <h1>
            Built in <span>Garhwal.</span>
          </h1>
          <p className="intro">
            We build software for businesses and teach people how to build it
            themselves.
          </p>
          <p>
            At our Srinagar studio, a project begins with a conversation about
            the work you do every day. That might be organising ride requests,
            sharing hotel availability or answering student enquiries. We design
            around those tasks, test a working version with you and help your
            team use it.
          </p>
          <a className="textlink" href="/products">
            Our work <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="panel">
          <h3>Visit the studio</h3>
          <p>{s.address}</p>
          <a href={s.maps} className="btn">
            Get directions <ArrowUpRight size={17} />
          </a>
          <h3 className="mt-10">Coding Academy</h3>
          <p>
            In the classroom, students practise these same skills through guided
            projects, code reviews and presentations.
          </p>
          <a className="textlink" href="/academy">
            View courses <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      {team.length > 0 && (
        <div className="mt-16">
          <SectionHeading tag="Our people" title="Meet the team" />
          <div className="cards">
            {team.map((t) => (
              <article className="panel" key={t._id}>
                {t.image && (
                  <img className="cover" src={t.image} alt={t.name} />
                )}
                <h3>{t.name}</h3>
                <strong>{t.role}</strong>
                <p>{t.summary}</p>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
function FAQ({ s }) {
  const rows = [
    [
      'Can I visit CrafWeb in person?',
      s.address +
        '. Call ' +
        s.phone +
        ' before visiting to arrange a meeting.',
    ],
    [
      'How do I get a project quote?',
      'Share your business, the tasks you want to simplify and your target launch date. We’ll discuss scope, cost and milestones with you.',
    ],
    [
      'Do I need to know coding before joining?',
      'Our introductory modules start with the basics. Talk to the academy about your goals and current experience to choose a suitable course.',
    ],
    [
      'Can you improve my existing website?',
      'Yes. Bring the current website and tell us where customers get stuck. We can review the design, content, speed and enquiry process.',
    ],
  ]
  return (
    <section className="wrap blockspace split">
      <SectionHeading tag="FAQs" title="Common questions" />
      <div className="faqs">
        {rows.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
function Page({ data: d }) {
  if (d.post) return <Article {...d} />
  if (d.service) return <Service {...d} />
  if (d.course) return <Course {...d} />
  switch (d.path) {
    case '/':
      return (
        <>
          <Hero {...d} />
          <Services home />
          <Academy {...d} home />
          <Reviews {...d} home />
          <Blog {...d} home />
          <FAQ {...d} />
        </>
      )
    case '/services':
      return (
        <>
          <Services />
          <ServiceCart s={d.s} />
        </>
      )
    case '/products':
      return <Products {...d} />
    case '/academy':
      return <Academy {...d} />
    case '/about':
      return <About {...d} />
    case '/careers':
      return <Careers {...d} />
    case '/contact':
      return <Contact {...d} />
    case '/reviews':
      return <Reviews {...d} />
    case '/blog':
      return <Blog {...d} />
    case '/privacy':
      return (
        <article className="wrap reading blockspace prose">
          <h1>Privacy notice</h1>
          <p>
            We store the details you send through project, course and
            recruitment forms to respond to your request, manage follow-ups and
            assess applications. Authorised CrafWeb staff can access these
            records. Please share only the details needed for your enquiry.
          </p>
          <p>
            We use your browser’s local storage for colour preferences and a
            session cookie for staff sign-in. Google Maps, WhatsApp, external
            images and other linked services may receive your IP address when
            loaded. Their own privacy policies apply.
          </p>
          <p>
            To update or request removal of your information, email{' '}
            <a href={'mailto:' + d.s.email}>{d.s.email}</a>.
          </p>
        </article>
      )
    default:
      return (
        <section className="wrap blockspace">
          <h1>Page not found.</h1>
          <a href="/" className="btn">
            Return home
          </a>
        </section>
      )
  }
}
const faqs = [
  [
    'Do you make websites for businesses in Srinagar Garhwal?',
    'Yes. We build websites for hotels, schools, shops and travel businesses in Srinagar and across Garhwal.',
  ],
  [
    'Which coding courses can I learn here?',
    'We teach MERN stack, AI, machine learning and data science. See the academy page for current courses and fees.',
  ],
  [
    'How is a project priced?',
    'We agree on features, delivery milestones and cost before work begins.',
  ],
]
function LocalInfo() {
  return (
    <section className="wrap blockspace">
      <h2>Website development and coding classes in Srinagar Garhwal</h2>
      <p className="intro">
        CrafWeb is a software studio and coding academy in Srinagar,
        Uttarakhand. Explore <a href="/services/web-development">websites</a>,{' '}
        <a href="/services/local-seo">local SEO</a> or our{' '}
        <a href="/academy">coding courses</a>.
      </p>
      {faqs.map(([q, a]) => (
        <details className="faq" key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  )
}
export default function Site({ data }) {
  return (
    <>
      <Header path={data.path} />
      <main>
        <Page data={data} />
        {data.path === '/' && <LocalInfo />}
      </main>
      <Footer s={data.s} path={data.path} />
    </>
  )
}
