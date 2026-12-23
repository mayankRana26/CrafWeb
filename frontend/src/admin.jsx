import { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import {
  LayoutDashboard,
  FileText,
  Boxes,
  Star,
  Users,
  UserRound,
  SquareUser,
  Contact,
  NotebookPen,
  FolderKanban,
  Wallet,
  School,
  BookOpen,
  Settings2,
  LogOut,
  Menu,
  X,
  Plus,
  ArrowUpRight,
  BriefcaseBusiness,
  Search,
  RefreshCw,
  PenLine,
  ChevronRight,
  ChevronLeft,
  Eye,
  EyeOff,
  ListFilter,
} from 'lucide-react'
import { groups, resources, today } from '../../shared/resources.js'
import { api } from './api.js'
import { Logo } from './Nav.jsx'
import { Overview, Status, money } from './Overview.jsx'
import { Editor } from './Editor.jsx'
import {lazy,Suspense} from 'react'
const BlogEditor=lazy(()=>import('./BlogEditor.jsx'))
const icons = {
  leads: Contact,
  clients: Users,
  projects: FolderKanban,
  payments: Wallet,
  admissions: NotebookPen,
  students: School,
  courses: BookOpen,
  jobs: BriefcaseBusiness,
  applications: FileText,
  blogs: PenLine,
  team: SquareUser,
  reviews: Star,
  settings: Settings2,
  products: Boxes,
}
function Login({ setUser }) {
  const [pending, busy] = useState(false),
    [error, show] = useState(''),
    [visible, toggle] = useState(false)
  async function login(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    busy(true)
    show('')
    try {
      setUser(await api('auth/login', 'POST', data))
    } catch (err) {
      show(err.message)
    } finally {
      busy(false)
    }
  }
  return (
    <section className="login">
      <form className="panel" onSubmit={login}>
        <Logo />
        <div className="eyebrow">Team workspace</div>
        <h1>Welcome back</h1>
        <p>Sign in to manage CrafWeb.</p>
        <label>
          Email address
          <input type="email" name="email" required autoComplete="username" />
        </label>
        <div className="pass">
          <label>
            Password
            <input
              type={visible ? 'text' : 'password'}
              name="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button
            type="button"
            aria-label="Show or hide password"
            onClick={() => toggle(!visible)}
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button disabled={pending} className="btn w-full">
          {pending ? 'Checking…' : 'Sign in'} <ArrowUpRight size={18} />
        </button>
      </form>
    </section>
  )
}
function Records({ module: k, edit, initial, onError, refresh }) {
  const [result, set] = useState(null),
    [q, search] = useState(''),
    [status, filter] = useState(initial),
    [page, move] = useState(1)
  const meta = resources[k],
    options = meta.fields.status?.options
  useEffect(() => {
    let active = true
    const timer = setTimeout(
      () => {
        api('admin/' + k + '?' + new URLSearchParams({ page, q, status }))
          .then((v) => {
            if (!active) return
            if (!v.rows.length && page > 1) move(page - 1)
            else set(v)
          })
          .catch(onError)
      },
      q ? 230 : 0,
    )
    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [page, q, status, k, refresh])
  const render = (r, key) =>
    key === 'status' ? (
      <Status value={r[key]} />
    ) : key === 'amount' ? (
      money(r[key])
    ) : key === 'progress' ? (
      (r[key] || 0) + '%'
    ) : key === 'followUp' && r[key] && r[key] <= today() ? (
      <b className="due">{r[key]}</b>
    ) : (
      r[key] || '—'
    )
  return (
    <section className="box records">
      {k !== 'settings' && (
        <div className="between controls">
          <label>
            <Search size={17} />
            <input
              type="search"
              aria-label="Search records"
              placeholder={'Search ' + meta.label.toLowerCase()}
              value={q}
              onChange={(e) => {
                search(e.target.value)
                move(1)
              }}
            />
          </label>
          {options && (
            <label>
              <ListFilter size={17} />
              <select
                aria-label="Filter by status"
                value={status}
                onChange={(e) => {
                  filter(e.target.value)
                  move(1)
                }}
              >
                <option value="">All statuses</option>
                {options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
          )}
        </div>
      )}
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              {meta.show.map((key) => (
                <th key={key}>{meta.fields[key].label}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {result?.rows.map((r) => (
              <tr key={r._id} onClick={() => edit(k, r)}>
                {meta.show.map((key) => (
                  <td key={key}>{render(r, key)}</td>
                ))}
                <td>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      edit(k, r)
                    }}
                  >
                    <PenLine size={15} /> Edit
                  </button>
                  {r.status === 'Published' &&
                    ['blogs', 'courses'].includes(k) && (
                      <a
                        className="ext"
                        href={(k === 'blogs' ? '/blog/' : '/academy/') + r.slug}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        View ↗
                      </a>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!result ? (
        <p>Loading records…</p>
      ) : !result.rows.length ? (
        <div className="tableempty">
          <Search />
          <h3>
            {q || status
              ? 'No matching records'
              : 'No ' + meta.label.toLowerCase() + ' yet'}
          </h3>
          <p>
            {q || status
              ? 'Try another search or status.'
              : 'Records you add will appear here.'}
          </p>
        </div>
      ) : (
        <div className="between pager">
          <small>
            {(page - 1) * 20 + 1}–{Math.min(page * 20, result.total)} of{' '}
            {result.total}
          </small>
          <div className="row">
            <button
              aria-label="Previous page"
              onClick={() => move(page - 1)}
              disabled={page === 1}
            >
              <ChevronLeft size={18} />
            </button>
            Page {page}
            <button
              aria-label="Next page"
              onClick={() => move(page + 1)}
              disabled={page * 20 >= result.total}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
function App() {
  const [user, setUser] = useState(undefined),
    [module, open] = useState('overview'),
    [initial, filter] = useState(''),
    [side, toggle] = useState(false),
    [editor, editRecord] = useState(null),
    [refresh, bump] = useState(0),
    [notice, note] = useState(''),
    [error, show] = useState('')
  const dash = module === 'overview',
    meta = resources[module]
  const reset = () => {
    setUser(null)
    editRecord(null)
    open('overview')
    show('')
    toggle(false)
    filter('')
  }
  useEffect(() => {
    api('auth/me').then(setUser).catch(reset)
  }, [])
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => note(''), 3200)
      return () => clearTimeout(t)
    }
  }, [notice])
  function onError(e) {
    if (e.status === 401) reset()
    else show(e.message)
  }
  function go(k, status = '') {
    open(k)
    filter(status)
    toggle(false)
    show('')
    window.scrollTo(0, 0)
  }
  function edit(k, r = {}) {
    editRecord({ module: k, record: r })
  }
  function done(k, msg) {
    editRecord(null)
    note(msg)
    bump((n) => n + 1)
  }
  if (user === undefined) return null
  if (!user) return <Login setUser={setUser} />
  return (
    <div className="crm">
      {side && (
        <button
          className="veil"
          onClick={() => toggle(false)}
          aria-label="Close navigation"
        />
      )}
      <aside className={side ? 'show' : ''}>
        <div className="between">
          <Logo />
          <button
            className="compact"
            onClick={() => toggle(false)}
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>
        <div className="sidelinks">
          <button
            className={dash ? 'current' : ''}
            onClick={() => go('overview')}
          >
            <LayoutDashboard />
            Overview
          </button>
          {Object.entries(groups).map(([name, items]) => (
            <section key={name}>
              <small>{name}</small>
              {items.map((k) => {
                const Icon = icons[k] || UserRound
                return (
                  <button
                    className={module === k ? 'current' : ''}
                    key={k}
                    onClick={() => go(k)}
                  >
                    <Icon />
                    {resources[k].label}
                  </button>
                )
              })}
            </section>
          ))}
        </div>
        <button
          className="logout"
          onClick={async () => {
            try {
              await api('auth/logout', 'POST', {})
              reset()
            } catch (e) {
              onError(e)
            }
          }}
        >
          <LogOut size={19} />
          Sign out
        </button>
      </aside>
      <main>
        <div className="crmhead between">
          <div className="row">
            <button
              className="compact"
              aria-label="Open menu"
              onClick={() => toggle(true)}
            >
              <Menu />
            </button>
            <span>Workspace</span>
            <ChevronRight size={16} />
            <strong>{meta?.label || 'Overview'}</strong>
          </div>
          <div className="row">
            <a href="/" target="_blank" rel="noopener noreferrer">
              View site <ArrowUpRight size={15} />
            </a>
            <button
              title="Refresh"
              aria-label="Refresh"
              onClick={() => {
                show('')
                bump((n) => n + 1)
              }}
            >
              <RefreshCw size={17} />
            </button>
            <i title={user.email}>{user.email[0].toUpperCase()}</i>
          </div>
        </div>
        <div className="desk">
          <div className="between titlebar">
            <div>
              <h1>{dash ? 'Overview' : meta.label}</h1>
              <p>
                {dash
                  ? new Date().toLocaleDateString('en-IN', {
                      day: 'numeric',
                      weekday: 'long',
                      month: 'long',
                      year: 'numeric',
                      timeZone: 'Asia/Kolkata',
                    })
                  : module === 'settings'
                    ? 'Contact details, Google Maps and homepage SEO'
                    : module === 'reviews'
                      ? 'Original Google reviews and source links'
                      : module === 'blogs'
                        ? 'Manage drafts, published articles and SEO'
                        : 'Manage ' + meta.label.toLowerCase()}
              </p>
            </div>
            {module !== 'settings' && (
              <button
                className="btn"
                onClick={() => edit(dash ? 'leads' : module)}
              >
                <Plus size={18} />
                New {dash ? 'lead' : meta.singular}
              </button>
            )}
          </div>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          {dash ? (
            <Overview key={refresh} go={go} edit={edit} onError={onError} />
          ) : (
            <Records
              key={module + initial}
              initial={initial}
              module={module}
              refresh={refresh}
              edit={edit}
              onError={onError}
            />
          )}
        </div>
      </main>
      {editor?.module==='blogs' ? <Suspense fallback={<div className="toast">Opening editor…</div>}>
        <BlogEditor record={editor.record} close={()=>editRecord(null)} done={done} onError={onError}/>
      </Suspense> : editor && (
        <Editor
          {...editor}
          close={() => editRecord(null)}
          done={done}
          onError={onError}
        />
      )}
      {notice && (
        <div role="status" className="toast">
          {notice}
        </div>
      )}
    </div>
  )
}
createRoot(document.getElementById('root')).render(<App />)
