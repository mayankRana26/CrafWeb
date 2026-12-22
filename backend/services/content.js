import { marked } from 'marked'
import sanitizeHtml from '../../dist/sanitize.cjs'
export function articleHTML(markdown) {
  return sanitizeHtml(marked.parse(markdown), {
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
    ],
    allowedAttributes: { a: ['href', 'title'] },
    allowedSchemes: ['https', 'http', 'mailto'],
    allowProtocolRelative: false,
    transformTags: { h1: 'h2' },
  })
}
