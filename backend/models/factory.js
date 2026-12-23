import mongoose from 'mongoose'
import { resources } from '../../shared/resources.js'
export function model(key, label) {
  const fields = {
    history: [{ at: Date, by: String, action: String }],
    publishedAt: Date,
  }
  for (const [prop, f] of Object.entries(resources[key].fields)) {
    fields[prop] = {
      type: f.type === 'number' ? Number : f.type === 'checkbox' ? Boolean : f.type==='faqs' ? [{_id:false,question:String,answer:String}] : String,
      required: f.required,
      ...(f.options ? { enum: f.options } : {}),
      unique: prop === 'slug',
      index: prop === 'slug' || prop === 'status' || prop === 'followUp',
    }
  }
  const schema = new mongoose.Schema(fields, {
    timestamps: true,
    optimisticConcurrency: true,
  })
  schema.index({ createdAt: -1 })
  return mongoose.model(label, schema, 'cw_' + key)
}
