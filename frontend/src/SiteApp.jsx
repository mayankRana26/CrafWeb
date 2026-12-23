import { Reviews } from './Reviews.jsx'
import { LocalGuide, AcademyVisit } from './LocalGuide.jsx'
import { ArrowUpRight, Check, Download } from 'lucide-react'
import { Header, Footer } from './Nav.jsx'
import { Contact, Enquiry, Careers } from './Forms.jsx'
import {
  Hero,
  Products,
  Services,
  ServiceCart,
  Academy,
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
          {c.title} course
          <span>.</span>
        </h1>
        <div className="detail-location">
          In-person classes in Srinagar Garhwal, Uttarakhand
        </div>
        <h4>
          {c.duration} · {c.fees}
        </h4>
        <p className="intro">{c.summary}</p>
        <img
          className="cover"
          src={c.image || '/courses/' + c.slug + '.webp'}
          alt={c.title + ' course at CrafWeb'}
          width="1200"
          height="630"
        />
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
        <div className="detail-location">Srinagar Garhwal, Uttarakhand</div>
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
      'श्रीनगर गढ़वाल में कोडिंग कहाँ से शुरू करें?',
      'अगर आप पहली बार कोड लिख रहे हैं, तो वेबसाइट का एक छोटा पेज बनाकर देखिए। हमारी अकादमी में आप HTML और CSS से शुरुआत करके अपना प्रोजेक्ट बना सकते हैं।',
    ],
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
      <div>
        <div className="eyebrow">Srinagar Garhwal</div>
        <h2>Web development and coding classes</h2>
        <p>
          Visit our studio to plan a website or see how a class works. Call
          ahead so we can set aside time for you.
        </p>
        <div className="related-links">
          <a href="/services/web-development">
            Website development <ArrowUpRight size={15} />
          </a>
          <a href="/academy">
            Coding courses <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <div className="faqs">
        {rows.map(([q, a]) => (
          <details key={q} lang={q.startsWith('श्री') ? 'hi' : 'en'}>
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
  if (d.service || d.course)
    return (
      <>
        {d.service ? <Service {...d} /> : <Course {...d} />}
        <LocalGuide {...d} />
      </>
    )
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
      return (
        <>
          <Academy {...d} />
          <AcademyVisit {...d} />
        </>
      )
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
export default function Site({ data }) {
  return (
    <>
      <Header path={data.path} />
      <main>
        <Page data={data} />
      </main>
      <Footer s={data.s} path={data.path} />
    </>
  )
}
