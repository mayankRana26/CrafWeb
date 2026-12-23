import {articleHTML} from '../services/content.js'
import { validate, validId, fail } from '../services/validation.js'
export function handlers(key, Model) {
  async function load(req) {
    const doc = await Model.findById(validId(req.params.id))
    if (!doc) fail(404, 'This record no longer exists.')
    if (req.get('If-Match') && String(doc.__v) !== req.get('If-Match'))
      fail(409, 'This record changed. Refresh before editing.')
    return doc
  }
  async function save(req, res, doc, create) {
    const values = validate(key, req.body, !create)
    const action = create
      ? 'Created'
      : values.status && values.status !== doc.status
        ? 'Status changed to ' + values.status
        : 'Edited ' +
          Object.keys(values)
            .filter((k) => doc[k] !== values[k])
            .join(', ')
    doc.set(values)
    // Old articles have no flags. Keep them tied with unflagged posts in the date sort.
    if (key === 'blogs') {
      for (const field of ['featured', 'trending', 'pinned'])
        if (doc[field] === false) doc[field] = undefined
    }
    if(key==='blogs' && doc.status==='Published'){
      const html=articleHTML(doc.content || '',doc.format)
      if(!html.replace(/<[^>]*>|&nbsp;/g,'').trim()&&!html.includes('<img '))fail(400,'Add article content before publishing.')
    }
    if (doc.status === 'Published' && !doc.publishedAt)
      doc.publishedAt = new Date()
    doc.history = [
      ...doc.history.slice(-49),
      { by: req.admin.email, at: new Date(), action },
    ]
    await doc.save()
    res.status(create ? 201 : 200).json(doc)
  }
  return {
    list: async (req, res) => {
      const page = Math.max(
        1,
        Math.min(100000, Number.parseInt(req.query.page) || 1),
      )
      const query = {}
      if (typeof req.query.status === 'string' && req.query.status)
        query.status = req.query.status
      if (typeof req.query.q === 'string' && req.query.q.trim()) {
        const match = new RegExp(
          RegExp.escape(req.query.q.trim().slice(0, 80)),
          'i',
        )
        query.$or = Object.keys(Model.schema.paths)
          .filter((k) => Model.schema.paths[k].instance === 'String')
          .map((k) => ({ [k]: match }))
      }
      const [rows, total] = await Promise.all([
        Model.find(query)
          .sort({ createdAt: -1, _id: -1 })
          .skip((page - 1) * 20)
          .limit(20)
          .lean(),
        Model.countDocuments(query),
      ])
      res.json({ rows, total, page })
    },
    get: async (req, res) => res.json(await load(req)),
    add: (req, res) => save(req, res, new Model(), true),
    edit: async (req, res) => save(req, res, await load(req), false),
    remove: async (req, res) => {
      const doc = await load(req)
      const result = await Model.deleteOne({ _id: doc._id, __v: doc.__v })
      if (!result.deletedCount) fail(409, 'Refresh and try again.')
      res.json({ ok: true })
    },
  }
}
