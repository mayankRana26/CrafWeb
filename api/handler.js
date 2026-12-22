// Vercel owns the HTTP listener. Reuse one connection pool per warm instance.
import express from 'express'
import mongoose from 'mongoose'
import app from '../backend/app.js'
import { connect } from '../backend/db.js'

const handler = express()
handler.disable('x-powered-by')
handler.set('trust proxy', 1)
let opening
let ready = false
async function database() {
  if (ready && mongoose.connection.readyState === 1) return
  if (!opening) {
    ready = false
    opening = connect()
      .then(() => {
        ready = true
      })
      .finally(() => {
        opening = undefined
      })
  }
  await opening
}

handler.use(async (req, res, next) => {
  try {
    await database()
  } catch (error) {
    console.error(
      'CrafWeb database unavailable. Check MONGODB_URI and Atlas access.',
      error.name,
    )
    return res.status(503).set('Cache-Control', 'no-store').json({
      ok: false,
      error: 'Database unavailable. Please try again later.',
    })
  }
  next()
})
handler.use(app)
export default handler
