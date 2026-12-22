import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { login, protect, logout } from '../controllers/auth.controller.js'
const router = Router()
router.post(
  '/login',
  rateLimit({
    windowMs: 900000,
    limit: 10,
    skipSuccessfulRequests: true,
    message: { error: 'Try again in 15 minutes.' },
  }),
  login,
)
router.get('/me', protect, (req, res) => res.json({ email: req.admin.email }))
router.post('/logout', protect, logout)
export default router
