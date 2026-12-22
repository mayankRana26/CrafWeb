import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'
import { randomBytes } from 'node:crypto'
import mongoose from 'mongoose'
import { connect } from '../backend/db.js'
import { setAdmin } from '../backend/controllers/auth.controller.js'
const rl = createInterface({
  input: process.stdin,
  output: new Writable({
    write(c, e, cb) {
      cb()
    },
  }),
  terminal: true,
})
try {
  const email = process.argv[2] || 'crafweb.sites@gmail.com'
  console.log(
    'Create or reset ' +
      email +
      '. Other sessions for this address will expire.',
  )
  process.stdout.write(
    'New password (12–128 characters, hidden). Press Enter to generate one: ',
  )
  const typed = await rl.question('')
  const password = typed || randomBytes(18).toString('base64url')
  console.log()
  await connect()
  await setAdmin({ email, password })
  console.log(
    'Admin ready at /admin.' +
      (!typed ? ' Save this generated password now: ' + password : ''),
  )
} catch {
  console.error(
    'Could not create admin. Check email, password length and MONGODB_URI.',
  )
  process.exitCode = 1
} finally {
  rl.close()
  await mongoose.disconnect()
}
