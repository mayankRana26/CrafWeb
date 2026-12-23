import { z } from 'zod'
import { resources } from '../../shared/resources.js'
export function fail(status, message) {
  throw Object.assign(Error(message), { status, public: true })
}
export function validId(value) {
  if (typeof value !== 'string' || !/^[a-f0-9]{24}$/i.test(value))
    fail(400, 'Invalid record ID.')
  return value
}
function field(f) {
  if(f.type==='checkbox')return z.boolean().optional()
  if(f.type==='faqs')return z.array(z.strictObject({question:z.string().trim().min(1).max(250),answer:z.string().trim().min(1).max(1500)})).max(12).optional()
  let check = z
    .string()
    .trim()
    .min(1)
    .max(
      f.type === 'editor'
        ? 60000
        : f.type === 'textarea'
          ? 6000
          : ['google', 'image', 'url'].includes(f.type)
            ? 2048
            : 250,
    )
  switch (f.type) {
    case 'number':
      check = z
        .number()
        .min(0)
        .max(f.max || 1e10)
      break
    case 'date':
      check = z.iso.date()
      break
    case 'tel':
      check = check
        .regex(/^\+?[\d ()-]{7,23}$/)
        .refine((s) => /^\d{7,15}$/.test(s.replace(/\D/g, '')))
      break
    case 'email':
      check = check.email()
      break
    case 'slug':
      check = check.max(110).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
      break
    case 'select':
      check = z.enum(f.options)
      break
    case 'url':
    case 'google':
    case 'image':
      check = check.refine((v) => {
        if (f.type === 'image' && /^\/media\/[a-f\d]{24}$/.test(v)) return true
        if (!URL.canParse(v)) return false
        const url = new URL(v)
        return (
          url.protocol === 'https:' &&
          !url.username &&
          !url.password &&
          (f.type !== 'google' ||
            /^(?:(?:www|maps)\.)?google\.(?:com|co\.in)$|^(?:maps\.app\.goo\.gl|g\.page|goo\.gl|search\.google\.com)$/.test(
              url.hostname,
            ))
        )
      })
      break
  }
  return f.required ? check : check.or(z.literal('')).optional()
}
export function validate(key, data, partial = false) {
  const fields = resources[key].fields
  const shape = z.strictObject(
    Object.fromEntries(Object.entries(fields).map(([k, f]) => [k, field(f)])),
  )
  const result = (partial ? shape.partial() : shape).safeParse(data)
  if (!result.success) {
    const k = result.error.issues[0].path[0]
    fail(
      400,
      'Check ' +
        (fields[k]?.label || 'the submitted fields') +
        '. ' +
        (fields[k]?.type === 'url' ? 'Use a valid HTTPS URL.' : ''),
    )
  }
  return result.data
}
