import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

test('Netlify only publishes a working CrafWeb backend URL', async () => {
  const previous = process.cwd()
  const original = process.env.BACKEND_URL
  const originalFetch = globalThis.fetch
  const temp = await mkdtemp(join(tmpdir(), 'crafweb-check-'))
  try {
    process.chdir(temp)
    await mkdir('dist/public', { recursive: true })
    process.env.BACKEND_URL = 'https://crafweb.com'
    await assert.rejects(import('../scripts/netlify.js?loop'), /BACKEND_URL/)
    process.env.BACKEND_URL = 'https://test-crafweb.vercel.app/'
    globalThis.fetch = async () => new Response(null, { status: 503 })
    await assert.rejects(import('../scripts/netlify.js?down'), /503/)
    await assert.rejects(readFile('dist/public/_redirects'), { code: 'ENOENT' })
    globalThis.fetch = async (url) => {
      if (url === 'https://test-crafweb.vercel.app/api/health') {
        return Response.json({ ok: true, service: 'crafweb' })
      }
      assert.equal(url, 'https://test-crafweb.vercel.app/')
      return new Response(
        '<div id="root"></div><script src="/site.js"></script>',
      )
    }
    await import('../scripts/netlify.js?ok')
    assert.equal(
      await readFile('dist/public/_redirects', 'utf8'),
      '/*  https://test-crafweb.vercel.app/:splat  200\n',
    )
  } finally {
    process.chdir(previous)
    globalThis.fetch = originalFetch
    if (original === undefined) delete process.env.BACKEND_URL
    else process.env.BACKEND_URL = original
    await rm(temp, { recursive: true, force: true })
  }
})
