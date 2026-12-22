import { writeFile } from 'node:fs/promises'

// Keep the last good Netlify deploy if the origin is missing or not ready.
const raw = process.env.BACKEND_URL?.trim() || ''
if (!/^https:\/\/[a-z0-9-]+\.vercel\.app\/?$/i.test(raw)) {
  throw Error(
    'Set BACKEND_URL in Netlify to your Vercel production URL, e.g. https://your-project.vercel.app (no /api).',
  )
}
const origin = new URL(raw).origin
async function check(path) {
  const response = await fetch(origin + path, {
    redirect: 'manual',
    signal: AbortSignal.timeout(25000),
  })
  if (response.status !== 200) {
    throw Error(
      'Vercel returned HTTP ' +
        response.status +
        ' at ' +
        path +
        '. Check the production URL, deployment access and MongoDB connection.',
    )
  }
  return response
}
const status = await (await check('/api/health')).json()
if (status.ok !== true || status.service !== 'crafweb') {
  throw Error('The Vercel URL did not return a healthy CrafWeb API.')
}
const home = await (await check('/')).text()
if (!home.includes('<div id="root">') || !home.includes('src="/site.js"')) {
  throw Error('The Vercel homepage did not return the CrafWeb site.')
}
// Files in dist/public win. Everything else, including / and /api/*,
// stays on the visitor's domain and is served by the Express app.
await writeFile('dist/public/_redirects', '/*  ' + origin + '/:splat  200\n')
console.log('CrafWeb health and homepage checks passed. Netlify proxy ready.')
