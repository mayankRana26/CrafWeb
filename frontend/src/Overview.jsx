import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Users,
  GraduationCap,
  IndianRupee,
  AlarmClock,
  ArrowRight,
} from 'lucide-react'
import { api } from './api.js'
import { resources } from '../../shared/resources.js'
export const money = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(n || 0)
export function Status({ value }) {
  return (
    <span className={'state ' + value.toLowerCase().replaceAll(' ', '-')}>
      {value}
    </span>
  )
}
export function Overview({ go, edit, onError }) {
  const [data, set] = useState(null)
  useEffect(() => {
    api('admin/overview').then(set).catch(onError)
  }, [])
  if (!data) return <p>Loading dashboard…</p>
  const { counts, totals, today, recent, pipeline } = data
  const dues = [
    ...data.sales.map((d) => ({ ...d, module: 'leads' })),
    ...data.academy.map((d) => ({ ...d, module: 'admissions' })),
  ].sort((a, b) => a.followUp.localeCompare(b.followUp))
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(Date.parse(today) - (6 - i) * 86400000),
      key = d.toISOString().split('T')[0]
    const n = (k) => data[k].find((v) => v._id === key)?.n || 0
    return {
      label: d.toLocaleDateString('en-IN', {
        weekday: 'short',
        timeZone: 'UTC',
      }),
      a: n('leads'),
      b: n('admissions'),
    }
  })
  const max = Math.max(4, ...days.flatMap((d) => [d.a, d.b]))
  return (
    <>
      <div className="metrics">
        {[
          ['Leads', counts.leads, 'leads', Users],
          ['Projects', counts.projects, 'projects', BriefcaseBusiness],
          ['Students', counts.students, 'students', GraduationCap],
          ['Received', money(totals.Received), 'payments', IndianRupee],
        ].map(([label, n, key, Icon], i) => (
          <button
            className={'box metric shade' + i}
            key={key}
            onClick={() => go(key)}
          >
            <span>
              <i>
                <Icon size={19} />
              </i>
              {label}
              <ArrowUpRight size={16} />
            </span>
            <strong>{n}</strong>
            <small>
              {
                [
                  (pipeline.find((v) => v._id === 'Converted')?.n || 0) +
                    ' converted',
                  counts.clients + ' clients',
                  counts.admissions + ' admission enquiries',
                  money(totals.Pending) + ' pending',
                ][i]
              }
            </small>
          </button>
        ))}
      </div>
      <div className="dashgrid">
        <section className="box">
          <div className="between">
            <h3>Enquiries</h3>
            <small>Last 7 days · IST</small>
          </div>
          <div className="legend">
            <span>Business</span>
            <span>Academy</span>
          </div>
          <div className="chart">
            {days.map((d) => (
              <div
                key={d.label}
                aria-label={
                  d.label + ' Business ' + d.a + ' and Academy ' + d.b
                }
              >
                <div>
                  <span
                    style={{ height: Math.max(2, (d.a / max) * 100) + '%' }}
                  >
                    <small>{d.a}</small>
                  </span>
                  <span
                    style={{ height: Math.max(2, (d.b / max) * 100) + '%' }}
                  >
                    <small>{d.b}</small>
                  </span>
                </div>
                {d.label}
              </div>
            ))}
          </div>
        </section>
        <section className="box">
          <div className="between">
            <h3>Sales pipeline</h3>
            <button onClick={() => go('leads')}>
              <ArrowUpRight size={18} />
            </button>
          </div>
          <div className="pipeline">
            {resources.leads.fields.status.options.map((status) => {
              const n = pipeline.find((i) => i._id === status)?.n || 0
              return (
                <button key={status} onClick={() => go('leads', status)}>
                  <span>{status}</span>
                  <progress value={n} max={counts.leads || 1} />
                  <b>{n}</b>
                </button>
              )
            })}
          </div>
        </section>
        <section className="box">
          <div className="between">
            <h3>Latest leads</h3>
            <button onClick={() => go('leads')}>
              View all <ArrowRight size={15} />
            </button>
          </div>
          {recent.map((r) => (
            <button
              className="entry"
              key={r._id}
              onClick={() => edit('leads', r)}
            >
              <i>{r.name[0]}</i>
              <span>
                {r.name}
                <small>{r.interest}</small>
              </span>
              <Status value={r.status} />
            </button>
          ))}
          {!recent.length && <p>New website enquiries will appear here.</p>}
        </section>
        <section className="box">
          <div className="between">
            <h3>Follow-ups due</h3>
            <AlarmClock size={19} />
          </div>
          {!dues.length && (
            <p>
              No follow-ups due today. Set a date on a lead or admission to see
              a reminder here.
            </p>
          )}
          {dues.map((r) => (
            <button
              className="entry"
              key={r._id}
              onClick={() => edit(r.module, r)}
            >
              <span>
                {r.name}
                <small>{r.course || r.interest}</small>
              </span>
              <small>{r.followUp === today ? 'Today' : r.followUp}</small>
            </button>
          ))}
        </section>
      </div>
    </>
  )
}
