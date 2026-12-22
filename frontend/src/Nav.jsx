import { useState, useEffect } from 'react'
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { services } from '../../shared/catalog.js'
import { wa } from './Forms.jsx'
export function Logo() {
  return (
    <a className="logo" href="/" aria-label="CrafWeb home">
      <img src="/logo-96.png" alt="" width="42" height="42" />
      <span className="wordmark">
        <b>CRAF</b>
        <b>WEB</b>
      </span>
    </a>
  )
}
const nav = [
  ['Home', '/'],
  ['Services', '/services'],
  ['Products', '/products'],
  ['Academy', '/academy'],
  ['About', '/about'],
  ['Careers', '/careers'],
  ['Blog', '/blog'],
  ['Contact', '/contact'],
]
export function Header({ path }) {
  const [open, setOpen] = useState(false),
    [more, setMore] = useState(false)
  useEffect(() => {
    function hide(e) {
      if (
        e.key === 'Escape' ||
        (e.type === 'pointerdown' && !e.target.closest('header'))
      ) {
        setOpen(false)
        setMore(false)
      }
    }
    document.addEventListener('pointerdown', hide)
    document.addEventListener('keydown', hide)
    return () => {
      document.removeEventListener('pointerdown', hide)
      document.removeEventListener('keydown', hide)
    }
  }, [])
  return (
    <header>
      <div className="wrap bar">
        <Logo />
        <nav className={open ? 'expanded' : ''} aria-label="Main">
          {nav.map(([title, href]) => (
            <div key={href} className="navitem">
              <a
                href={href}
                aria-current={
                  path === href || path.startsWith(href + '/')
                    ? 'page'
                    : undefined
                }
              >
                {title}
              </a>
              {href === '/services' && (
                <>
                  <button
                    aria-expanded={more}
                    aria-label="Show services"
                    onClick={() => setMore(!more)}
                  >
                    <ChevronDown size={14} />
                  </button>
                  {more && (
                    <div className="submenu">
                      {services.map((v) => (
                        <a href={'/services/' + v.slug} key={v.slug}>
                          {v.title}
                          <ArrowUpRight size={15} />
                        </a>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>
        <div className="actions">
          <a href="/contact" className="btn">
            Let’s talk <ArrowUpRight size={17} />
          </a>
          <button
            className="mobile"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
export function Footer({ s, path }) {
  return (
    <footer>
      {path !== '/contact' && (
        <div className="wrap footcta">
          <h2>Have a project in mind?</h2>
          <a href="/contact" className="btn">
            Start a conversation <ArrowUpRight size={18} />
          </a>
        </div>
      )}
      <div className="wrap footgrid">
        <div>
          <Logo />
          <a href={s.maps}>{s.address}</a>
        </div>
        <div>
          <h4>Explore</h4>
          {nav.slice(1, 4).map(([t, h]) => (
            <a key={h} href={h}>
              {t}
            </a>
          ))}
          <a href="/reviews">Google reviews</a>
        </div>
        <div>
          <h4>Company</h4>
          {nav.slice(4).map(([t, h]) => (
            <a key={h} href={h}>
              {t}
            </a>
          ))}
        </div>
        <div>
          <h4>Get in touch</h4>
          <a href={'mailto:' + s.email}>{s.email}</a>
          <a href={'tel:' + s.phone}>{s.phone}</a>
          {s.instagram && <a href={s.instagram}>Instagram ↗</a>}
          <a href={wa(s)}>WhatsApp ↗</a>
        </div>
      </div>
      <div className="wrap bottom">
        <span>
          © {new Date().getFullYear()} {s.name}
        </span>
        <a href="/privacy">Privacy notice</a>
      </div>
      <a
        href={'tel:' + s.phone.replace(/[^\d+]/g, '')}
        className="floatcall"
        aria-label="Call CrafWeb"
      >
        <Phone size={22} />
      </a>
      <a href={wa(s)} className="floatwa" aria-label="WhatsApp CrafWeb">
        <MessageCircle size={23} />
      </a>
    </footer>
  )
}