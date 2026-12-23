import sharp from 'sharp'
import {storeImage} from '../services/cloudinary.js'
import Media from '../models/media.model.js'
import { validId, fail } from '../services/validation.js'
export async function upload(req, res) {
  let data
  try {
    if (!Buffer.isBuffer(req.body)) throw Error()
    data = await sharp(req.body, { limitInputPixels: 24000000 })
      .rotate()
      .resize(1600, 1200, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 84 })
      .toBuffer()
  } catch {
    fail(400, 'Choose a valid PNG, JPEG or WebP under 4 MB.')
  }
  const url=await storeImage(data)
  if(url) return res.status(201).json({url})
  const file = await Media.create({ data })
  res.status(201).json({ url: '/media/' + file.id })
}
export async function media(req, res) {
  const file = await Media.findById(validId(req.params.id))
  if (!file) fail(404, 'Image not found.')
  res
    .set('Cache-Control', 'public,max-age=86400')
    .type('image/webp')
    .send(file.data)
}
