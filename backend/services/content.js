import { isArticleImage } from '../../shared/article-image.js'
import { marked } from 'marked'
import sanitizeHtml from '../../dist/sanitize.cjs'

export function articleHTML(content, format) {
  const html = format === 'rich' ? content : marked.parse(content)
  return sanitizeHtml(html, {
    allowedTags: [
      'h2',
      'h3',
      'h4',
      'p',
      'ul',
      'ol',
      'li',
      'strong',
      'em',
      's',
      'u',
      'mark',
      'code',
      'pre',
      'blockquote',
      'a',
      'hr',
      'br',
      'table',
      'thead',
      'th',
      'tbody',
      'tr',
      'td',
      'img',
    ],
    allowedAttributes: {
      a: ['href', 'title'],
      img: ['src', 'alt', 'title', 'loading', 'decoding'],
      p: ['style'],
      h2: ['style'],
      h3: ['style'],
      h4: ['style'],
      ol: ['start'],
    },
    allowedStyles: { '*': { 'text-align': [/^(left|right|center|justify)$/] } },
    allowedSchemes: ['https', 'http', 'mailto'],
    allowProtocolRelative: false,
    transformTags: {
      h1: 'h2',
      img: (tagName, attrs) => ({
        tagName,
        attribs: {
          ...attrs,
          loading: 'lazy',
          decoding: 'async',
          alt: attrs.alt || '',
        },
      }),
    },
    exclusiveFilter: ({ tag, attribs }) =>
      tag === 'img' && !isArticleImage(attribs.src),
  })
}
