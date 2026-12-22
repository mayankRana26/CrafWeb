import mongoose from 'mongoose'
export default mongoose.model(
  'Media',
  new mongoose.Schema({ data: Buffer }, { timestamps: true }),
)
