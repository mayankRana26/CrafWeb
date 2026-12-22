import { scrypt, randomBytes, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { SignJWT, jwtVerify, decodeJwt } from 'jose'
import Admin from '../models/admin.model.js'
import { fail } from '../services/validation.js'
import { z } from 'zod'
const derive = (password, salt) =>
  promisify(scrypt)(password, salt, 64, {
    N: 32768,
    r: 8,
    p: 2,
    maxmem: 67108864,
  })
const credentials = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(12).max(128),
})
const cookie = 'cw_session'
const options = {
  path: '/api',
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production' || process.env.VERCEL === '1',
  sameSite: 'strict',
}
const fresh = () => randomBytes(32).toString('hex')
export async function setAdmin(input) {
  const { email, password } = credentials.parse(input)
  const salt = fresh()
  await Admin.findOneAndUpdate(
    { email },
    {
      salt,
      secret: fresh(),
      passwordHash: (await derive(password, salt)).toString('hex'),
    },
    { upsert: true },
  )
}
export async function login(req, res) {
  const result = credentials.safeParse(req.body)
  const invalid = () => fail(401, 'Email or password is incorrect.')
  if (!result.success) invalid()
  const { email, password } = result.data
  const a = await Admin.findOne({ email })
  const hash = await derive(password, a?.salt || fresh())
  if (!a || !timingSafeEqual(hash, Buffer.from(a.passwordHash, 'hex')))
    invalid()
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuer('crafweb')
    .setSubject(String(a._id))
    .setIssuedAt()
    .setExpirationTime('8h')
    .sign(Buffer.from(a.secret, 'hex'))
  res.cookie(cookie, token, { ...options, maxAge: 28800000 }).json({ email })
}
export async function protect(req, res, next) {
  const token = req.cookies[cookie]
  if (!token) fail(401, 'Sign in to continue.')
  try {
    const { payload } = await jwtVerify(
      token,
      async () => {
        const id = decodeJwt(token).sub
        if (typeof id !== 'string' || !/^[a-f0-9]{24}$/.test(id)) throw Error()
        req.admin = await Admin.findById(id)
        return Buffer.from(req.admin.secret, 'hex')
      },
      { algorithms: ['HS256'], issuer: 'crafweb' },
    )
    if (payload.sub !== String(req.admin._id)) throw Error()
  } catch {
    fail(401, 'Session expired. Sign in again.')
  }
  next()
}
export async function logout(req, res) {
  await Admin.updateOne({ _id: req.admin._id }, { secret: fresh() })
  res.clearCookie(cookie, options).json({ ok: true })
}
