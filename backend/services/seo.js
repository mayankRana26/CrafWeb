import { pages } from '../../shared/catalog.js'
export const escapeHTML = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const jsonForScript = (data) =>
  JSON.stringify(data).replaceAll('<', '\\u003c')
export function head(d, base) {
  const { s, path, service, course, post, missing } = d
  const item = service || course || post
  const url = base + path
  const title = missing
    ? 'Page not found'
    : path === '/'
      ? /srinagar/i.test(s.metaTitle || '')
        ? s.metaTitle
        : 'CrafWeb | Website Development & Coding Classes in Srinagar Garhwal'
      : item?.metaTitle ||
        (item
          ? item.title +
            (post
              ? ''
              : course
                ? ' course in Srinagar Garhwal'
                : ' in Srinagar Garhwal')
          : pages[path][0]) + ' | CrafWeb'
  const localDescription = service
    ? service.title + ' in Srinagar Garhwal. ' + service.summary
    : course
      ? [
          course.title + ' course in Srinagar Garhwal',
          course.duration,
          course.fees,
          'Explore the syllabus, practice project and admissions at CrafWeb.',
        ]
          .filter(Boolean)
          .join(' · ')
      : null
  const desc = missing
    ? 'Page not found'
    : path === '/'
      ? s.description || pages[path][1]
      : item?.description || localDescription || item?.summary || pages[path][1]
  const image = new URL(
    item?.image ||
      (service
        ? '/' + service.slug + '.webp'
        : course && d.guide
          ? '/courses/' + course.slug + '.webp'
          : '/share.jpg'),
    base,
  ).href
  const business = {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': base + '/#studio',
    name: s.name,
    url: base + '/',
    image: base + '/share.jpg',
    logo: base + '/logo.png',
    areaServed: ['Srinagar Garhwal', 'Pauri Garhwal', 'Uttarakhand'],
    telephone: s.phone,
    email: s.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.address?.replace(
        /,\s*Srinagar Garhwal,?\s*Uttarakhand\s*246174$/i,
        '',
      ),
      addressLocality: 'Srinagar Garhwal',
      addressRegion: 'Uttarakhand',
      postalCode: '246174',
      addressCountry: 'IN',
    },
    hasMap: s.maps,
    sameAs: [s.maps, s.instagram].filter(Boolean),
  }
  const graph = [
      business,
      { '@type': 'WebSite', name: 'CrafWeb', url: base + '/' },
    ],
    org = { '@id': business['@id'] }
  if (course)
    graph.push({
      '@type': 'Course',
      name: course.title,
      description: course.summary,
      provider: {
        '@type': 'EducationalOrganization',
        '@id': base + '/academy#school',
        name: 'CrafWeb Coding Academy',
        address: business.address,
        parentOrganization: org,
        url: base + '/academy',
      },
      url,
    })
  if (service)
    graph.push({
      '@type': 'Service',
      name: service.title,
      provider: org,
      areaServed: business.areaServed,
      url,
      description: service.summary,
    })
  if (post)
    graph.push({
      '@type': 'BlogPosting',
      headline: post.title,
      keywords:post.tags || undefined,
      abstract:post.answer || undefined,
      description: desc,
      inLanguage: post.language || 'en-IN',
      author:
        post.author === 'CrafWeb Team'
          ? org
          : { '@type': 'Person', name: post.author },
      publisher: org,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      image,
      mainEntityOfPage: url,
    })
  if (path === '/academy' && d.courses?.length) {
    graph.push({
      '@type': 'ItemList',
      name: 'Coding courses in Srinagar Garhwal',
      itemListElement: d.courses.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.title,
        url: base + '/academy/' + c.slug,
      })),
    })
  }
  if (item) {
    const parent = '/' + path.split('/')[1]
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        ['Home', '/'],
        [pages[parent][0], parent],
        [item.title, path],
      ].map(([name, route], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: base + route,
      })),
    })
  }
  const meta = (k, v) =>
    '<meta ' +
    (k.startsWith('og:') ? 'property' : 'name') +
    '="' +
    k +
    '" content="' +
    escapeHTML(v) +
    '">'
  return (
    '<title>' +
    escapeHTML(title) +
    '</title>' +
    meta('description', desc) +
    (path === '/' && base === 'https://crafweb.com'
      ? meta('google-site-verification', 'WIUDk91ZjnMF0sIoxM-4imjplDN6ndqvFhaZSHk1R4s')
      : '') +
    (missing
      ? meta('robots', 'noindex')
      : '<link rel="canonical" href="' + escapeHTML(url) + '">') +
    meta('og:locale', post?.language === 'hi' ? 'hi_IN' : 'en_IN') +
    meta('og:site_name', s.name) +
    meta('og:title', title) +
    meta('og:description', desc) +
    meta('og:type', post ? 'article' : 'website') +
    meta('og:image', image) +
    meta('og:url', url) +
    meta('twitter:card', 'summary_large_image') +
    '<script type="application/ld+json">' +
    jsonForScript({ '@context': 'https://schema.org', '@graph': graph }) +
    '</script>'
  )
}
