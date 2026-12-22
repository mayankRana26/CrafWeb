import { useState, useEffect } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react'
import { api } from './api.js'
import { services } from '../../shared/catalog.js'
export const wa = (s) => 'https://wa.me/' + s.phone.replace(/\D/g, '')
export function Enquiry({ course, job, courses = [] }) {
  const [track, setTrack] = useState(
    course ? 'admissions' : job ? 'applications' : 'leads',
  )
  const [status, setStatus] = useState(''),
    [error, setError] = useState('')
  const [topic, setTopic] = useState('Business website')
  const admission = track === 'admissions'
  useEffect(() => {
    const service = services.find(
      (s) => s.slug === new URLSearchParams(location.search).get('service'),
    )
    if (service) setTopic(service.title)
  }, [])
  async function send(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setError('')
    setStatus('busy')
    try {
      await api('forms/' + track, 'POST', {
        ...data,
        consent: true,
        ...(job ? { jobId: job._id } : {}),
        ...(course ? { course: course.slug } : {}),
      })
      setStatus('sent')
    } catch (e) {
      setError(e.message)
      setStatus('')
    }
  }
  if (status === 'sent')
    return (
      <div className="panel success" role="status">
        <CheckCircle2 size={36} />
        <h3>{job ? 'Application received' : 'Thanks for getting in touch.'}</h3>
        <p>
          Our team will review your {job ? 'application' : 'enquiry'} and
          contact you using the details you provided.
        </p>
        <button className="textlink" onClick={() => setStatus('')}>
          Send another response
        </button>
      </div>
    )
  return (
    <form
      className="panel form"
      id={job ? undefined : 'enquire'}
      onSubmit={send}
    >
      <h3 className="wide">
        {job
          ? 'Apply for ' + job.title
          : course
            ? 'Ask about this course'
            : 'How can we help?'}
      </h3>
      {!course && !job && (
        <div className="wide tabs">
          {[
            ['leads', 'Start a project'],
            ['admissions', 'Join a course'],
          ].map(([k, t]) => (
            <button
              className={track === k ? 'on' : ''}
              type="button"
              key={k}
              onClick={() => {
                setTrack(k)
                setError('')
              }}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      <label>
        Full name
        <input required name="name" autoComplete="name" maxLength={100} />
      </label>
      <label>
        Phone
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          pattern="[+]?[0-9 \(\)\-]{7,23}"
          required
          placeholder="+91"
        />
      </label>
      <label className={job || admission ? 'wide' : ''}>
        Email {job ? '' : '(optional)'}
        <input
          type="email"
          name="email"
          autoComplete="email"
          required={!!job}
        />
      </label>
      {job ? (
        <label className="wide">
          CV or portfolio link
          <input name="resume" type="url" placeholder="https://" required />
        </label>
      ) : admission ? (
        !course && (
          <label className="wide">
            Course
            <select required name="course" defaultValue="">
              <option disabled value="">
                Choose a course
              </option>
              {courses.map((c) => (
                <option value={c.slug} key={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
        )
      ) : (
        <>
          <label>
            Project type
            <select
              name="interest"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              {[
                'Business website',
                ...services.map((s) => s.title),
                'Other',
              ].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="wide">
            Budget (optional)
            <input name="budget" placeholder="Your approximate range in ₹" />
          </label>
        </>
      )}
      <label className="wide">
        {job ? 'Cover note' : 'Message'}
        <textarea
          name="message"
          rows="4"
          maxLength={3000}
          placeholder={
            admission
              ? 'Which batch timings work for you?'
              : job
                ? 'What would you bring to the team?'
                : 'What would you like to build?'
          }
          required={!admission && !job}
        />
      </label>
      <label className="wide check">
        <input required type="checkbox" name="consent" />
        <span>
          I agree to be contacted about my {job ? 'application' : 'enquiry'}.{' '}
          <a href="/privacy" target="_blank">
            Privacy notice
          </a>
        </span>
      </label>
      {error && (
        <p role="alert" className="wide error">
          {error}
        </p>
      )}
      <button className="btn wide" disabled={!!status}>
        {status ? 'Sending…' : job ? 'Submit application' : 'Send enquiry'}{' '}
        <ArrowUpRight size={18} />
      </button>
    </form>
  )
}
export function Contact({ s, courses }) {
  return (
    <div className="wrap split blockspace">
      <section>
        <div className="eyebrow">Contact us</div>
        <h1>
          Let’s talk<span>.</span>
        </h1>
        <p className="intro">
          Tell us about your business or visit the academy to discuss a course.
        </p>
        <div className="details">
          {[
            [Phone, s.phone, 'tel:' + s.phone],
            [Mail, s.email, 'mailto:' + s.email],
            [MapPin, s.address, s.maps],
            [MessageCircle, 'Chat on WhatsApp', wa(s)],
          ].map(([Icon, value, href]) => (
            <a key={value} href={href}>
              <Icon />
              {value}
            </a>
          ))}
        </div>
        <iframe
          title="CrafWeb Solutions office in Srinagar"
          loading="lazy"
          src="https://www.google.com/maps?q=30.2233317,78.790553&z=17&output=embed"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
      <Enquiry courses={courses} />
    </div>
  )
}
export function Careers({ jobs }) {
  return (
    <section className="wrap blockspace">
      <div className="eyebrow">Careers</div>
      <h1>
        Join our team<span>.</span>
      </h1>
      {jobs.length ? (
        <div className="jobs">
          {jobs.map((job) => (
            <details key={job._id} className="panel">
              <summary>
                <b>{job.title}</b>
                <span>
                  {job.location} · {job.type}
                </span>
              </summary>
              <div className="split">
                <div>
                  <h3>{job.title}</h3>
                  <p>{job.summary}</p>
                  <h4>What we’re looking for</h4>
                  <p className="whitespace-pre-line">{job.requirements}</p>
                  {job.deadline && (
                    <strong>Apply by {job.deadline} (IST)</strong>
                  )}
                </div>
                <Enquiry job={job} />
              </div>
            </details>
          ))}
        </div>
      ) : (
        <div className="empty">
          <h3>No current openings</h3>
          <p>
            We post new roles and application deadlines here. In the meantime,
            explore the work we do.
          </p>
          <a className="textlink" href="/products">
            Explore our products <ArrowUpRight />
          </a>
        </div>
      )}
    </section>
  )
}
