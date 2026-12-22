import { Router } from 'express'
export function crud(c, single = false) {
  const r = Router()
  r.get('/', c.list)
  r.get('/:id', c.get)
  r.patch('/:id', c.edit)
  if (!single) {
    r.post('/', c.add)
    r.delete('/:id', c.remove)
  }
  return r
}
