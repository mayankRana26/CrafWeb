import mongoose from 'mongoose'
export default mongoose.model(
  'Admin',
  new mongoose.Schema(
    {
      email: { type: String, unique: true, required: true },
      passwordHash: String,
      salt: String,
      secret: String,
    },
    { timestamps: true },
  ),
)
