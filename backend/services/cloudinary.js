import { createHash, randomUUID } from 'node:crypto'
import { fail } from './validation.js'

// Only the server needs upload credentials. A configured but broken account must
// never silently route a new file back into the legacy database.
function config(env) {
  const url = env.CLOUDINARY_URL ? new URL(env.CLOUDINARY_URL) : null
  if (url && url.protocol !== 'cloudinary:')
    throw Error('Invalid Cloudinary URL')
  const cloud = url?.hostname || env.CLOUDINARY_CLOUD_NAME
  const key = url ? decodeURIComponent(url.username) : env.CLOUDINARY_API_KEY
  const secret = url
    ? decodeURIComponent(url.password)
    : env.CLOUDINARY_API_SECRET
  const preset = env.CLOUDINARY_UPLOAD_PRESET
  if (!cloud && !key && !secret && !preset) return null
  if (
    !cloud ||
    !/^[a-zA-Z0-9_-]+$/.test(cloud) ||
    (key || secret ? !(key && secret) : !preset)
  )
    throw Error('Incomplete Cloudinary configuration')
  return { cloud, key, secret, preset }
}

// A build can verify the storage choice without printing credentials or uploading files.
export function imageStorage(env = process.env) {
  try {
    const account = config(env)
    if (!account) return 'MongoDB'
    return account.secret ? 'Cloudinary signed' : 'Cloudinary preset'
  } catch {
    throw Error('Invalid image storage configuration. Check the Cloudinary variables.')
  }
}

export async function storeImage(data, env = process.env, send = fetch) {
  try {
    const account = config(env)
    if (!account) return null
    const { cloud, key, secret, preset } = account
    const body = new FormData()
    body.set(
      'file',
      new Blob([data], { type: 'image/webp' }),
      randomUUID() + '.webp',
    )
    if (key) {
      const fields = {
        folder: 'CrafWeb/uploads',
        overwrite: 'false',
        public_id: randomUUID(),
        timestamp: String(Math.floor(Date.now() / 1000)),
      }
      if (preset) fields.upload_preset = preset
      const payload = Object.keys(fields)
        .sort()
        .map((k) => k + '=' + fields[k])
        .join('&')
      for (const [k, v] of Object.entries(fields)) body.set(k, v)
      body.set('api_key', key)
      body.set(
        'signature',
        createHash('sha256')
          .update(payload + secret)
          .digest('hex'),
      )
    } else {
      body.set('upload_preset', preset)
    }
    const response = await send(
      'https://api.cloudinary.com/v1_1/' + cloud + '/image/upload',
      {
        method: 'POST',
        body,
        redirect: 'error',
        signal: AbortSignal.timeout(22000),
      },
    )
    if (!response.ok) throw Error('Upload rejected')
    const { secure_url: url } = await response.json()
    if (
      typeof url !== 'string' ||
      !url.startsWith('https://res.cloudinary.com/' + cloud + '/image/upload/')
    )
      throw Error('Invalid image URL')
    return url
  } catch {
    fail(
      502,
      'Cloudinary upload failed. Check the upload settings and try again.',
    )
  }
}
