import { Router, raw } from 'express'
import { media, upload } from '../controllers/media.controller.js'
import { protect } from '../controllers/auth.controller.js'
const r = Router()
r.get('/media/:id', media)
r.post(
  '/api/admin/media',
  protect,
  raw({ type: ['image/jpeg', 'image/png', 'image/webp'], limit: '5mb' }),
  upload,
)
export default r
