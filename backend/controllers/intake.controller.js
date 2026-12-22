import { models } from '../models/index.js'
import { isOpen } from '../../shared/resources.js'
import { validate, validId, fail } from '../services/validation.js'
export const intake = (key) => async (req, res) => {
  const {
    name,
    email,
    phone,
    message,
    interest,
    budget,
    course,
    jobId,
    resume,
    consent,
  } = req.body || {}
  if (consent !== true) fail(400, 'Please agree to be contacted.')
  const entry = { name, email, phone, message, status: 'New' }
  if (key === 'applications') {
    const job = await models.jobs.findById(validId(jobId))
    if (!job || !isOpen(job)) fail(409, 'This role is closed.')
    Object.assign(entry, { jobId, resume, role: job.title })
  } else if (key === 'admissions') {
    if (
      typeof course !== 'string' ||
      !(await models.courses.exists({ slug: course, status: 'Published' }))
    )
      fail(400, 'Select an available course.')
    entry.course = course
  } else Object.assign(entry, { interest, budget })
  await models[key].create({
    ...validate(key, entry),
    history: [
      { at: new Date(), by: 'Website', action: 'Received via public form' },
    ],
  })
  res.status(201).json({ ok: true })
}
