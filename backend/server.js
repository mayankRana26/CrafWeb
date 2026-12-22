import 'dotenv/config'
import mongoose from 'mongoose'
import { connect } from './db.js'
import app from './app.js'
try {
  await connect()
} catch (e) {
  console.error(
    'Database connection failed. Check MONGODB_URI, network access and DB permissions.',
    e.name,
  )
  process.exit(1)
}
const port = Number(process.env.PORT || 4000)
const server = app.listen(port, () =>
  console.log('CrafWeb ready at http://localhost:' + port + ' and /admin'),
)
for (const event of ['SIGTERM', 'SIGINT'])
  process.on(event, () =>
    server.close(async () => {
      await mongoose.disconnect()
      process.exit(0)
    }),
  )
