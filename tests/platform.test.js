import test, { before, after } from 'node:test'
import assert from 'node:assert/strict'
import mongoose from 'mongoose'
import { randomUUID } from 'node:crypto'
import request from 'supertest'
import app from '../backend/app.js'
import { connect } from '../backend/db.js'
import { setAdmin } from '../backend/controllers/auth.controller.js'
import { models } from '../backend/models/index.js'
import { resources } from '../shared/resources.js'
import { seed } from '../backend/services/seed.js'
const agent = request.agent(app)
const login = { email: 'owner@example.org', password: randomUUID() }
const visit = (path) => request(app).get(path)
const write = (path, data, method = 'post') =>
  agent[method]('/api/' + path)
    .set('X-CrafWeb', '1')
    .send(data)
const person = {
  name: 'Test Visitor',
  phone: '+91 9000000001',
  email: 'visitor@example.org',
  consent: true,
}
const admin = (path, data, method) => write('admin/' + path, data, method)
const list = (path) =>
  agent
    .get('/api/admin/' + path)
    .expect(200)
    .then((r) => r.body)
const change = (path, data) => admin(path, data, 'patch')
const remove = (path) => admin(path, undefined, 'delete')
const db = 'cw_test_' + randomUUID().replaceAll('-', '')
before(async () => {
  const raw = process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017'
  if (!/^mongodb:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/?$/.test(raw))
    throw Error('Use a local test server without a database path.')
  await connect(raw.replace(/\/$/, '') + '/' + db)
  await setAdmin(login)
  await write('auth/login', login).expect(200)
})
after(async () => {
  if (mongoose.connection.name === db) await mongoose.connection.dropDatabase()
  await mongoose.disconnect()
})
test('Admin routes require authentication and reject untrusted writes', async () => {
  for (const k of Object.keys(resources))
    await visit('/api/admin/' + k).expect(401)
  await agent.post('/api/admin/leads').send({}).expect(403)
  await admin('clients', { name: 'x', phone: '123' }).expect(400)
  await admin('leads', {
    ...person,
    status: 'New',
    interest: 'Quote',
    history: [],
  }).expect(400)
  await agent.get('/api/auth/me').expect(200)
})
test('SEO, published pages, listing, internal product enquiries and course brochure', async () => {
  await seed()
  const home = await visit('/').expect(200)
  assert.match(home.text, /application\/ld\+json/)
  assert.match(home.text, /rel="canonical"/)
  assert.match(
    home.text.split('</head>')[0],
    /<meta name="google-site-verification" content="[^"]+">/,
  )
  assert.match(home.text, /Divine Kalptaru/)
  assert.match(home.text, /As a yoga instructor/)
  assert.doesNotMatch(home.text, /crafrweb|Rishav Rana|Mayank Rana/)
  const { text } = await visit('/products').expect(200)
  assert.doesNotMatch(text, /google-site-verification/)
  const work = text.split('<main>')[1].split('</main>')[0]
  assert.equal((work.match(/<article/g) || []).length, 5)
  const links = [...work.matchAll(/<a [^>]*href="([^"]+)"/g)]
  assert.deepEqual(
    links.map((link) => link[1]),
    [
      'app-development',
      'ui-ux-design',
      'web-development',
      'web-development',
      'custom-software',
    ].flatMap((slug) => ['/services/' + slug, '/contact?service=' + slug]),
  )
  assert.doesNotMatch(work, /<button|onclick/i)
  assert.match(work, /Kridha Tour and Travels/)
  assert.equal((await list('courses')).total, 4)
  const page = await visit('/academy/mern-stack').expect(200)
  assert.match(page.text, /"@type":"Course"/)
  await visit('/brochure/mern-stack.pdf')
    .expect('Content-Type', /pdf/)
    .expect(200)
  await visit('/projects').expect(301).expect('Location', '/products')
  await visit('/nonexistent').expect(404)
  const robots = await visit('/robots.txt')
  assert.match(robots.text, /sitemap.xml/)
  const { text: xml } = await visit('/sitemap.xml')
  assert.match(xml, /academy\/data-science/)
  assert.doesNotMatch(xml, /admin/)
})
test('Review migration upgrades the exact old excerpt once and preserves editorial changes', async () => {
  const installs = mongoose.connection.collection('installations')
  const marker = { _id: 'google-reviews-dec23-v1' }
  const divine = await models.reviews
    .findOne({ name: 'Divine Kalptaru' })
    .lean()
  const legacy = divine.text.split(' They understood')[0]
  const initial = await models.reviews.find().lean()
  assert.equal(initial.length, 3)
  await models.reviews.deleteMany({ name: { $ne: divine.name } })
  await models.reviews.updateOne(
    { _id: divine._id },
    {
      $set: {
        text: legacy,
        source: 'https://www.google.com/maps?cid=3009223897930881638',
      },
    },
  )
  await installs.deleteOne(marker)
  await seed()
  await seed()
  const { body } = await visit('/api/google-reviews').expect(200)
  assert.equal(body.count, 3)
  assert.equal(body.rating, 5)
  assert.equal(body.checked, '2026-12-23')
  assert.deepEqual(
    body.items.map((r) => r.name),
    ['Kridha tour and travels', 'Mahii', 'Divine Kalptaru'],
  )
  assert.equal(body.items[2].text, divine.text)
  assert.equal(new Set(body.items.map((r) => r.source)).size, 3)
  for (const path of ['/', '/reviews']) {
    const html = (await visit(path).expect(200)).text.split('</main>')[0]
    for (const r of body.items) {
      assert.ok(html.includes(r.text))
      assert.ok(html.includes('cite="' + r.source + '"'))
    }
    assert.ok(!html.includes('Review excerpt'))
  }
  await models.reviews.updateOne(
    { _id: divine._id },
    { $set: { text: 'Editor change', status: 'Draft' } },
  )
  await installs.deleteOne(marker)
  await seed()
  const edited = await models.reviews.findById(divine._id).lean()
  assert.equal(edited.text, 'Editor change')
  const reduced = (await visit('/api/google-reviews').expect(200)).body
  assert.equal(reduced.items.length, 2)
  assert.equal(reduced.rating, undefined)
  assert.ok(!(await visit('/reviews')).text.includes('Editor change'))
  await models.reviews.updateOne(
    { _id: divine._id },
    { $set: { text: divine.text, status: 'Published' } },
  )
})

test('Places returns original language, attribution, source and actual aggregate', async (t) => {
  const { googleReviews } = await import('../backend/services/reviews.js')
  const key = process.env.GOOGLE_PLACES_KEY
  t.after(() => {
    if (key === undefined) delete process.env.GOOGLE_PLACES_KEY
    else process.env.GOOGLE_PLACES_KEY = key
  })
  process.env.GOOGLE_PLACES_KEY = 'mock'
  t.mock.method(globalThis, 'fetch', async () =>
    Response.json({
      rating: 4.3,
      userRatingCount: 15,
      reviews: [
        {
          text: { text: 'Translation' },
          originalText: { languageCode: 'hi', text: 'बहुत अच्छा काम 👏' },
          rating: 4,
          authorAttribution: {
            displayName: 'Test author',
            uri: 'https://maps.google.com/',
          },
          googleMapsUri: 'https://maps.google.com/review',
        },
      ],
    }),
  )
  const d = await googleReviews({ placeId: 'test' })
  assert.equal(d.live, true)
  assert.equal(d.rating, 4.3)
  assert.equal(d.count, 15)
  assert.equal(d.items[0].text, 'बहुत अच्छा काम 👏')
  assert.equal(d.items[0].language, 'hi')
  assert.equal(d.items[0].source, 'https://maps.google.com/review')
  assert.equal(d.items[0].profile, 'https://maps.google.com/')
  assert.equal(await models.reviews.countDocuments({ name: 'Test author' }), 0)
})

test('Local guides render in HTML, use published records and preserve editorial controls', async () => {
  const { services } = await import('../shared/catalog.js')
  const { localPosts } = await import('../backend/services/localPosts.js')
  const pages = [
    ...services.map((x) => '/services/' + x.slug),
    ...(await list('courses')).rows.map((c) => '/academy/' + c.slug),
  ]
  const titles = new Set()
  for (const path of pages) {
    const { text } = await visit(path).expect(200)
    const main = text.split('<main>')[1].split('</main>')[0]
    assert.match(main, /class="guide-steps"/)
    assert.match(main, /lang="hi"/)
    assert.match(main, /Srinagar Garhwal/)
    assert.equal((main.match(/<h1[ >]/g) || []).length, 1)
    assert.ok(
      text.includes('rel="canonical" href="https://crafweb.com' + path + '"'),
    )
    titles.add(text.match(/<title>(.*?)<\/title>/)[1])
    const graph = JSON.parse(
      text.split('type="application/ld+json">')[1].split('</script>')[0],
    )['@graph']
    assert.ok(graph.find((i) => i['@type'] === 'BreadcrumbList'))
  }
  assert.equal(titles.size, 13)
  for (const post of localPosts) await visit('/blog/' + post.slug).expect(200)
  const doc = await models.blogs.findOne({ slug: localPosts[0].slug })
  assert.match(
    (await visit('/services/web-development')).text,
    /website-cost-srinagar-garhwal/,
  )
  await change('blogs/' + doc.id, { status: 'Draft' }).expect(200)
  await seed()
  assert.doesNotMatch(
    (await visit('/services/web-development')).text
      .split('<main>')[1]
      .split('</main>')[0],
    /website-cost-srinagar-garhwal/,
  )
  await visit('/blog/' + doc.slug).expect(404)
  await change('blogs/' + doc.id, { status: 'Published' }).expect(200)
})
test('Blog draft, publication, safe article HTML, update, public removal and sitemap', async () => {
  const blog = {
    title: 'Learning to code',
    category: 'Studio',
    author: 'Team',
    summary: 'A practical guide',
    content:
      '## First lesson\n\n**Welcome**\n\n<script>window.bad=true</script>',
    slug: 'learning-to-code',
    status: 'Draft',
  }
  const { body: b } = await admin('blogs', blog).expect(201)
  const route = 'blogs/' + b._id,
    link = '/blog/' + b.slug
  await visit(link).expect(404)
  assert.doesNotMatch((await visit('/blog')).text, /Learning to code/)
  await admin('blogs', blog).expect(409)
  await change(route, { status: 'Published' }).expect(200)
  const page = await visit(link).expect(200)
  assert.match(page.text, /<strong>Welcome<\/strong>/)
  assert.doesNotMatch(page.text, /window.bad/)
  for (const p of ['/', '/blog', '/sitemap.xml'])
    assert.ok((await visit(p)).text.includes(link))
  await change(route, { title: 'New headline' }).expect(200)
  assert.match((await visit(link)).text, /New headline/)
  await remove(route).expect(200)
  await visit(link).expect(404)
  assert.ok(!(await visit('/sitemap.xml')).text.includes(link))
})
test('Open, edit, apply, shortlist, close, expire and delete a job and application', async () => {
  const job = {
    title: 'Designer',
    location: 'Srinagar',
    type: 'Full-time',
    summary: 'Design layouts',
    requirements: 'Portfolio',
    status: 'Draft',
  }
  const { body: r } = await admin('jobs', job).expect(201)
  const path = 'jobs/' + r._id
  const data = {
    ...person,
    jobId: r._id,
    resume: 'https://example.org/folio',
    status: 'Hired',
  }
  assert.doesNotMatch((await visit('/careers')).text, /Designer/)
  await write('forms/applications', data).expect(409)
  await change(path, { status: 'Open', title: 'UI Designer' }).expect(200)
  assert.match((await visit('/careers')).text, /UI Designer/)
  await write('forms/applications', { ...data, resume: 'bad' }).expect(400)
  await write('forms/applications', data).expect(201)
  const applicant = (await list('applications')).rows[0]
  assert.equal(applicant.role, 'UI Designer')
  assert.equal(applicant.status, 'New')
  const id = 'applications/' + applicant._id
  await change(id, { status: 'Shortlisted' }).expect(200)
  assert.equal((await list(id)).status, 'Shortlisted')
  await change(path, { status: 'Closed' }).expect(200)
  await write('forms/applications', data).expect(409)
  await change(path, { status: 'Open', deadline: '2020-10-31' }).expect(200)
  await write('forms/applications', data).expect(409)
  await remove(path).expect(200)
  assert.equal((await list('applications')).total, 1)
  await remove(id).expect(200)
  assert.equal((await list('applications')).total, 0)
})
test('Leads, admissions, search, history, dashboard and version checks', async () => {
  await write('forms/admissions', { ...person, course: 'fake' }).expect(400)
  await write('forms/admissions', { ...person, course: 'mern-stack' }).expect(
    201,
  )
  await write('forms/leads', {
    ...person,
    interest: 'Online store',
    notes: 'untrusted',
  }).expect(201)
  const r = (await list('leads?q=store')).rows[0]
  assert.equal(r.notes, undefined)
  await change('leads/' + r._id, {
    status: 'Contacted',
    followUp: '2026-01-01',
    notes: 'Discuss a demo',
  }).expect(200)
  await change('leads/' + r._id, { notes: 'overwrite' })
    .set('If-Match', '0')
    .expect(409)
  assert.equal((await list('leads/' + r._id)).history.length, 2)
  await admin('payments', {
    name: 'Test',
    amount: 3100,
    reference: 'INV-01',
    status: 'Received',
  }).expect(201)
  const o = await list('overview')
  assert.equal(o.totals.Received, 3100)
  assert.equal(o.counts.admissions, 1)
  assert.equal(o.sales.length, 1)
})
test('Media stored as webp and settings can be updated', async () => {
  const { body } = await agent
    .post('/api/admin/media')
    .set('X-CrafWeb', '1')
    .set('Content-Type', 'image/webp')
    .send(
      (await import('node:fs')).readFileSync('frontend/public/knot-small.webp'),
    )
    .expect(201)
  await visit(body.url).expect(200).expect('Content-Type', /webp/)
  const settings = (await list('settings')).rows[0]
  await change('settings/' + settings._id, { metaTitle: 'Studio test' }).expect(
    200,
  )
  // A title without the city uses the local SEO fallback.
  assert.match(
    (await visit('/')).text,
    /<title>CrafWeb .*Srinagar Garhwal<\/title>/,
  )
  await change('settings/' + settings._id, {
    metaTitle: 'Studio test in Srinagar',
  }).expect(200)
  assert.match(
    (await visit('/')).text,
    /<title>Studio test in Srinagar<\/title>/,
  )
  await remove('settings/' + settings._id).expect(404)
})
test('Remaining modules support full edits, deletion, and published-only public access', async () => {
  const examples = {
    students: {
      name: 'Test',
      course: 'MERN',
      phone: person.phone,
      status: 'Active',
    },
    team: {
      name: 'Test',
      role: 'Test role',
      summary: 'Profile',
      status: 'Draft',
    },
    projects: {
      title: 'Project',
      client: 'Test',
      progress: 40,
      status: 'Planning',
    },
    clients: { name: 'Test', phone: person.phone, status: 'Active' },
  }
  for (const [k, v] of Object.entries(examples)) {
    const { body } = await admin(k, v).expect(201)
    await change(k + '/' + body._id, { ...v }).expect(200)
    await remove(k + '/' + body._id).expect(200)
  }
  for (const k of ['reviews', 'products', 'courses']) {
    const r = (await list(k)).rows[0]
    await change(k + '/' + r._id, { status: 'Draft' }).expect(200)
    await remove(k + '/' + r._id).expect(200)
    await seed()
    assert.equal(await models[k].countDocuments({ _id: r._id }), 0)
  }
})
test('Cloudinary uploads use backend settings and fail closed on errors', async () => {
  const { storeImage } = await import('../backend/services/cloudinary.js')
  const data = Buffer.from('sample')
  const secure_url =
    'https://res.cloudinary.com/demo/image/upload/v42/CrafWeb/uploads/image.webp'
  const signed = { CLOUDINARY_URL: 'cloudinary://key:test-secret@demo' }
  const preset = {
    CLOUDINARY_CLOUD_NAME: 'demo',
    CLOUDINARY_UPLOAD_PRESET: 'test',
  }
  assert.equal(await storeImage(data, {}), null)
  for (const env of [signed, preset]) {
    const result = await storeImage(
      data,
      env,
      async (url, { body, method }) => {
        assert.equal(url, 'https://api.cloudinary.com/v1_1/demo/image/upload')
        assert.equal(method, 'POST')
        assert.equal(body.get('file').type, 'image/webp')
        assert.ok(!Array.from(body.values()).includes('test-secret'))
        if (env === signed) {
          assert.equal(body.get('overwrite'), 'false')
          assert.match(body.get('signature'), /^[a-f0-9]{64}$/)
        } else {
          assert.equal(body.get('upload_preset'), 'test')
          assert.ok(!body.has('api_key'))
        }
        return Response.json({ secure_url })
      },
    )
    assert.equal(result, secure_url)
  }
  await assert.rejects(
    storeImage(data, preset, async () => new Response('', { status: 401 })),
    { status: 502 },
  )
  await assert.rejects(
    storeImage(data, signed, async () =>
      Response.json({ secure_url: 'https://example.org/bad' }),
    ),
    { status: 502 },
  )
  await assert.rejects(storeImage(data, { CLOUDINARY_CLOUD_NAME: 'demo' }), {
    status: 502,
  })
})

test('Rich drafts can be empty and publish only safe article content', async () => {
  const values = {
    title: 'Rich post',
    slug: 'rich-post',
    category: 'News',
    author: 'Studio',
    summary: 'A new post',
    format: 'rich',
    content: '<p></p>',
    status: 'Draft',
    pinned: true,
  }
  const { body } = await admin('blogs', values).expect(201)
  const path = 'blogs/' + body._id
  await change(path, { status: 'Published' }).expect(400)
  await visit('/blog/rich-post').expect(404)
  const image = 'https://res.cloudinary.com/demo/image/upload/v42/test.webp'
  const content =
    '<h2>Lesson</h2><img src="' +
    image +
    '" onerror="badCode()"><img src="https://example.org/tracker.png"><script>badCode()</script>'
  const published = await change(path, {
    status: 'Published',
    pinned: false,
    content,
  }).expect(200)
  assert.equal(published.body.pinned, undefined)
  const page = await visit('/blog/rich-post').expect(200)
  assert.ok(page.text.includes(image))
  assert.doesNotMatch(page.text, /tracker\.png|badCode/)
  await remove(path).expect(200)
})

test('Logout removes access', async () => {
  await write('auth/logout', {}).expect(200)
  await agent.get('/api/admin/overview').expect(401)
})
