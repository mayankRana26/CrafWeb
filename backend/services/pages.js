import { publishedReviews } from './reviews.js'
import { serviceGuides, courseGuides, caseStudies } from './localGuides.js'
import { models as m } from '../models/index.js'
import { pages, services } from '../../shared/catalog.js'
import { isOpen } from '../../shared/resources.js'
import { articleHTML } from './content.js'
const pub = { status: 'Published' }
const safe = '-history -__v'
const courses = () => m.courses.find(pub).select(safe).sort({ _id: 1 }).lean()
const blogs = () =>
  m.blogs
    .find(pub)
    .select(safe + ' -content -faqs -answer')
    .sort({ pinned: -1, featured: -1, publishedAt: -1 })
    .lean()
export async function getPage(path) {
  const s = await m.settings.findOne().select(safe).lean()
  const result = { s, path }
  const [, section, slug, extra] = path.split('/')
  if (extra === undefined && slug) {
    if (section === 'services')
      result.service = services.find((v) => v.slug === slug)
    if (section === 'academy')
      result.course = await m.courses
        .findOne({ ...pub, slug })
        .select(safe)
        .lean()
    if (section === 'blog') {
      const post = await m.blogs
        .findOne({ ...pub, slug })
        .select(safe)
        .lean()
      if (post) {
        result.post = {
          ...post,
          html: articleHTML(post.content,post.format),
          minutes: Math.max(
            1,
            Math.ceil(post.content.replace(/<[^>]+>/g,' ').trim().split(/\s+/).length / 210),
          ),
        }
        delete result.post.content
        result.blogs = await blogs()
          .where('_id')
          .ne(post._id)
          .sort({ pinned: -1, featured: -1, publishedAt: -1 })
          .limit(3)
      }
    }
  }
  if (
    !Object.hasOwn(pages, path) &&
    !result.service &&
    !result.course &&
    !result.post
  )
    return { ...result, missing: true }
  const tasks = []
  const add = (k, p) =>
    tasks.push(Promise.resolve(p).then((v) => (result[k] = v)))
  if (['/', '/academy', '/contact'].includes(path)) add('courses', courses())
  if (['/', '/products'].includes(path))
    add('products', m.products.find(pub).select(safe).sort({ order: 1 }).lean())
  if (['/', '/blog'].includes(path))
    add('blogs', blogs().limit(path === '/' ? 3 : 0))
  if (['/', '/reviews'].includes(path))
    add('reviewData', publishedReviews())
  if (path === '/about') add('team', m.team.find(pub).select(safe).lean())
  if (path === '/careers')
    add(
      'jobs',
      m.jobs
        .find({ status: 'Open' })
        .select(safe)
        .sort({ createdAt: -1 })
        .lean()
        .then((list) => list.filter(isOpen)),
    )
  const guide = result.service
    ? serviceGuides[slug]
    : result.course && Object.hasOwn(courseGuides, slug)
      ? courseGuides[slug]
      : null
  if (guide) {
    result.guide = guide
    if (guide.project)
      add(
        'example',
        m.products
          .findOne({ ...pub, name: guide.project })
          .select('name')
          .lean(),
      )
    if (guide.related)
      result.related = services
        .filter((v) => guide.related.includes(v.slug))
        .map(({ slug, title }) => ({ slug, title }))
  }
  const reading =
    guide?.article ||
    (path === '/academy' && 'coding-classes-srinagar-garhwal-guide')
  if (reading)
    add(
      'reading',
      m.blogs
        .findOne({ ...pub, slug: reading })
        .select('title slug')
        .lean(),
    )
  await Promise.all(tasks)
  if (result.example)
    result.example = { ...result.example, ...caseStudies[result.example.name] }
  if (path === '/products')
    result.products = result.products.map((p) => ({
      ...p,
      study: Object.hasOwn(caseStudies, p.name)
        ? caseStudies[p.name]
        : undefined,
    }))
  for (const article of [result.post, ...(result.blogs || [])]) {
    if (article && /[\u0900-\u097F]/.test(article.title))
      article.language = 'hi'
  }
  result.liveReviews = Boolean(
    process.env.GOOGLE_PLACES_KEY && (process.env.GOOGLE_PLACE_ID || s.placeId),
  )
  return result
}
export async function sitemap(base) {
  const urls = [
    ...Object.keys(pages),
    ...services.map((v) => '/services/' + v.slug),
  ]
  const xml = (path) => '<url><loc>' + base + path + '</loc></url>'
  return (
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    [
      ...urls,
      ...(await courses()).map((c) => '/academy/' + c.slug),
      ...(await blogs()).map((b) => '/blog/' + b.slug),
    ]
      .map(xml)
      .join('') +
    '</urlset>'
  )
}
