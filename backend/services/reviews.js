import { models } from '../models/index.js'
import { matchingSummary } from './reviewSnapshot.js'
export async function publishedReviews() {
  const items = await models.reviews
    .find({ status: 'Published' })
    .select('name text rating date source status -_id')
    .sort({ date: -1, _id: 1 })
    .limit(12)
    .lean()
  return { live: false, items, ...matchingSummary(items) }
}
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
            'X-Goog-FieldMask':
              'reviews,rating,userRatingCount,googleMapsUri,attributions',
          },
          signal: AbortSignal.timeout(3000),
        },
      )
      if (response.ok) {
        const data = await response.json()
        const items = (data.reviews || [])
          .filter((r) => r.authorAttribution?.displayName && r.rating)
          .map((r) => ({
            name: r.authorAttribution.displayName,
            profile: r.authorAttribution.uri,
            photo: r.authorAttribution.photoUri,
            text: r.originalText?.text ?? r.text?.text ?? '',
            language: r.originalText?.languageCode || r.text?.languageCode,
            rating: r.rating,
            source: r.googleMapsUri || data.googleMapsUri || s.maps,
            date: r.publishTime?.slice(0, 10),
          }))
        return {
          live: true,
          items,
          rating: data.rating,
          count: data.userRatingCount,
          maps: data.googleMapsUri,
          attributions: data.attributions || [],
        }
      }
      console.warn('Google Places returned', response.status)
    } catch {
      console.warn('Google Places unavailable')
    }
  }
  return publishedReviews()
}
