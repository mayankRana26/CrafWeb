import PDFDocument from 'pdfkit'
import { models } from '../models/index.js'
import { fail } from '../services/validation.js'
export async function brochure(req, res) {
  const c = await models.courses.findOne({
    slug: req.params.slug,
    status: 'Published',
  })
  if (!c) fail(404, 'Course not found.')
  const s = await models.settings.findOne()
  const pdf = new PDFDocument({ size: 'A4', margin: 52 })
  res.attachment(c.slug + '-crafweb.pdf')
  pdf.pipe(res)
  function line(str, size = 12, color = '#373353', space = 10) {
    if (!str) return
    const parts = str
      .replaceAll('₹', 'INR ')
      .split(/([\u0900-\u097F]+)/)
      .filter(Boolean)
    parts.forEach((part, i) => {
      const subset = /[\u0900-\u097F]/.test(part) ? 'devanagari' : 'latin'
      pdf
        .font(
          'node_modules/@fontsource/noto-sans-devanagari/files/noto-sans-devanagari-' +
            subset +
            '-400-normal.woff',
        )
        .fillColor(color)
        .fontSize(size)
        .text(part, {
          continued: i < parts.length - 1,
          paragraphGap: space,
          lineGap: 4,
        })
    })
  }
  line('CRAFWEB    /    CODING ACADEMY', 13, '#6240d8', 28)
  line(c.title, 32, '#16152b')
  line([c.duration, c.fees].filter(Boolean).join('   |   '), 14, '#6240d8')
  line(c.summary)
  line('Course modules', 18, '#16152b')
  c.syllabus
    .split('\n')
    .forEach((v, i) =>
      line(String(i + 1).padStart(2, '0') + '     ' + v, 12, '#373353', 5),
    )
  line('Project and career paths', 18, '#16152b')
  line(c.outcomes)
  line(c.certificate)
  line('Contact the academy', 18, '#6240d8')
  line(s.address + '\n' + s.phone + '    /    ' + s.email)
  pdf.end()
}
