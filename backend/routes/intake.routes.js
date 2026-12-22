import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { intake } from '../controllers/intake.controller.js'
const router = Router()
router.use(
  rateLimit({
    limit: 12,
    windowMs: 900000,
    message: { error: 'Please wait before submitting again.' },
  }),
)
for (const key of ['applications', 'leads', 'admissions'])
  router.post('/' + key, intake(key))
export default router
