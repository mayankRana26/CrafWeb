import { models } from '../models/index.js'
export async function googleReviews(s) {
  const key = process.env.GOOGLE_PLACES_KEY,
    id = process.env.GOOGLE_PLACE_ID || s.placeId
  if (key && id) {
    try {
      const response = await fetch(
        'https://places.googleapis.com/v1/places/' + encodeURIComponent(id),
        {
          headers: {
            'X-Goog-Api-Key': key,
            'X-Goog-FieldMask': 'reviews,googleMapsUri,attributions',
          },
          signal: AbortSignal.timeout(3000),
        },
      )
      if (response.ok) {
        const data = await response.json()
        const items = (data.reviews || [])
          .filter((r) => r.text?.text && r.authorAttribution?.displayName)
          .map((r) => ({
            name: r.authorAttribution.displayName,
            profile: r.authorAttribution.uri,
            photo: r.authorAttribution.photoUri,
            text: r.text.text,
            rating: r.rating,
            source: r.googleMapsUri || data.googleMapsUri || s.maps,
            date: r.publishTime?.slice(0, 10),
          }))
        return { live: true, items, attributions: data.attributions || [] }
      }
      console.warn('Google Places returned', response.status)
    } catch {
      console.warn('Google Places unavailable')
    }
  }
  return {
    live: false,
    items: await models.reviews
      .find({ status: 'Published' })
      .select('-history -__v')
      .sort({ date: -1 })
      .limit(12)
      .lean(),
  }
}
