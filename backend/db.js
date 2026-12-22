import 'dotenv/config'
import mongoose from 'mongoose'
import { seed } from './services/seed.js'
export async function connect(uri = process.env.MONGODB_URI) {
  if (!uri) throw Error('Set MONGODB_URI in the root .env first.')
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
    maxPoolSize: 8,
    maxIdleTimeMS: 60000,
  })
  await Promise.all(Object.values(mongoose.models).map((m) => m.init()))
  await seed()
}
