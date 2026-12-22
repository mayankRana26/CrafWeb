import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import compression from 'compression'
import cookieParser from 'cookie-parser'
import { rateLimit } from 'express-rate-limit'
import { render } from '../dist/render.js'
import { getPage, sitemap } from './services/pages.js'
import { head, jsonForScript } from './services/seo.js'
import { redirects } from '../shared/catalog.js'
import admin from './routes/admin.routes.js'
import auth from './routes/auth.routes.js'
import forms from './routes/intake.routes.js'
import media from './routes/media.routes.js'
import { brochure } from './controllers/brochure.controller.js'
import { protect } from './controllers/auth.controller.js'
import { articleHTML } from './services/content.js'
import { googleReviews } from './services/reviews.js'
import { models } from './models/index.js'
import { fail } from './services/validation.js'
const base = new URL(process.env.SITE_URL || 'https://crafweb.com').origin
const app = express()
if (process.env.VERCEL === '1') app.set('trust proxy', 1)
else if (process.env.TRUST_PROXY_HOPS)
  app.set('trust proxy', Number(process.env.TRUST_PROXY_HOPS))
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        'img-src': ["'self'", 'data:', 'https:'],
        'upgrade-insecure-requests':
          process.env.NODE_ENV === 'production' ? [] : null,
        'script-src': ["'self'", 'https://www.googletagmanager.com'],
        'connect-src': [
          "'self'",
          'https://*.google-analytics.com',
          'https://www.googletagmanager.com',
        ],
        'frame-src': ["'self'", 'https://www.google.com'],
      },
    },
  }),
)
app.use(compression(), cookieParser())
app.use(
  express.static('dist/public', { index: false, maxAge: 0, redirect: false }),
)
app.use(
  '/api',
  (req, res, next) => {
    res.set('Cache-Control', 'no-store')
    if (!['GET', 'HEAD'].includes(req.method)) {
      if (
        req.get('X-CrafWeb') !== '1' ||
        ['cross-site', 'same-site'].includes(req.get('Sec-Fetch-Site'))
      )
        fail(403, 'Use the CrafWeb form.')
      if (
        req.method !== 'DELETE' &&
        !req.is('application/json') &&
        req.path !== '/admin/media'
      )
        fail(415, 'JSON required.')
    }
    next()
  },
  express.json({ limit: '500kb' }),
)
app.get('/api/health', (req, res) =>
  res.json({ ok: models.settings.db.readyState === 1, service: 'crafweb' }),
)
app.use('/api/auth', auth)
app.use('/api/forms', forms)
app.use(media)
app.post('/api/admin/preview', protect, (req, res) =>
  res.json({
    html: articleHTML(String(req.body.content || '').slice(0, 60000)),
  }),
)
app.use('/api/admin', admin)
app.get(
  '/api/google-reviews',
  rateLimit({ windowMs: 60000, limit: 12 }),
  async (req, res) =>
    res.json(await googleReviews(await models.settings.findOne().lean())),
)
app.use('/api', (req, res) =>
  res.status(404).json({ error: 'Unknown endpoint.' }),
)
app.get('/brochure/:slug.pdf', brochure)
app.get('/robots.txt', (req, res) =>
  res
    .type('text')
    .send(
      'User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\nSitemap: ' +
        base +
        '/sitemap.xml\n',
    ),
)
app.get('/sitemap.xml', async (req, res) =>
  res.type('xml').send(await sitemap(base)),
)
function documentShell(meta, bundle, body = '', data = {}) {
  return (
    '<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="preload" href="/heading.woff2" as="font" type="font/woff2" crossorigin><script src="/theme.js"></script><link rel="stylesheet" href="/styles.css">' +
    meta +
    '</head><body><div id="root">' +
    body +
    '</div><script type="application/json" id="data">' +
    jsonForScript(data) +
    '</script>' +
    (bundle === 'site'
      ? '<script async src="https://www.googletagmanager.com/gtag/js?id=G-NN3KLE81C1"></script><script src="/ga.js"></script>'
      : '') +
    (bundle === 'site' ? '<script type="module" src="/' : '<script defer src="/') +
    bundle +
    '.js"></script></body></html>'
  )
}
app.get('/admin', (req, res) =>
  res
    .set({ 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' })
    .send(
      documentShell(
        '<title>CrafWeb CRM</title><meta name="robots" content="noindex,nofollow">',
        'admin',
      ),
    ),
)
app.get('/{*rest}', async (req, res) => {
  res.set('Cache-Control', 'no-store')
  const path = req.path
  if (Object.hasOwn(redirects, path)) return res.redirect(301, redirects[path])
  if (/^\/[a-z0-9/-]+\/$/.test(path) && !path.includes('//'))
    return res.redirect(301, path.slice(0, -1))
  const data = JSON.parse(JSON.stringify(await getPage(path)))
  res
    .status(data.missing ? 404 : 200)
    .send(documentShell(head(data, base), 'site', render(data), data))
})
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err)
  const conflict = err.code === 11000 || err.name === 'VersionError'
  const status = conflict ? 409 : err.status || 500
  if (status >= 500) console.error(err.name)
  res
    .status(status)
    .json({
      error: conflict
        ? 'Duplicate slug or stale record. Refresh and check the slug.'
        : err.public
          ? err.message
          : status === 413
            ? 'File or text too large.'
            : status === 400
              ? 'Invalid data.'
              : 'Could not complete the request.',
    })
})
export default app
