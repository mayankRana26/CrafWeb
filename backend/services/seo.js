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
  const desc = missing
    ? 'Page not found'
    : path === '/'
      ? s.description || pages[path][1]
      : item?.description || item?.summary || pages[path][1]
  const image = new URL(item?.image ||
      (service ? '/' + service.slug + '.webp' : '/share.jpg'), base).href
  const business = {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': base + '/#studio',
    name: s.name,
    url: base + '/',
    image: base + '/share.jpg',
    logo: base + '/logo.png',
    areaServed: ['Srinagar', 'Pauri Garhwal', 'Uttarakhand'],
    telephone: s.phone,
    email: s.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.address,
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
        name: 'CrafWeb Coding Academy',
        url: base + '/academy',
      },
      url,
    })
  if (service)
    graph.push({
      '@type': 'Service',
      name: service.title,
      provider: org,
      areaServed: 'Uttarakhand',
      url,
      description: service.summary,
    })
  if (post)
    graph.push({
      '@type': 'BlogPosting',
      headline: post.title,
      description: desc,
      author: { '@type': 'Person', name: post.author },
      publisher: org,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      image,
      mainEntityOfPage: url,
    })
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
    (missing
      ? meta('robots', 'noindex')
      : '<link rel="canonical" href="' + escapeHTML(url) + '">') +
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
