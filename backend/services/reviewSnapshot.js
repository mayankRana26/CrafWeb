// Public CrafWeb listing checked on 23 December 2026. Keep text and links paired.
// Index zero occupies the same installation ID as the original Divine excerpt.
export const googleSnapshot = [
  {
    name: 'Divine Kalptaru',
    source: 'https://maps.app.goo.gl/58RxCys44BGmJdSr9',
    rating: '5',
    date: '2026-12-21',
    text: `As a yoga instructor at Divine Kalptaru, I had a wonderful experience working with CrafWeb Solutions for our website development. They understood our vision and beautifully reflected the essence of yoga, wellness, and mindfulness through the website.

The design is elegant, professional, mobile-friendly, and easy to navigate. What impressed me most was their attention to detail, creativity, and commitment to understanding our requirements.

I highly recommend CrafWeb Solutions in Srinagar Garhwal, Uttarakhand, to anyone looking for professional website development, creative web design, and reliable digital solutions.

Thank you, CrafWeb Solutions, for bringing our vision to life! 🙏`,
  },
  {
    name: 'Kridha tour and travels',
    source: 'https://maps.app.goo.gl/w17cEBLk8F8erixc8',
    rating: '5',
    date: '2026-12-22',
    text: `We at Kridha Tour and Travels had a wonderful experience working with CrafWeb Solutions for our travel website development.

They understood our business requirements and provided a professional, modern and user-friendly website at a very affordable price. From attractive UI/UX design and mobile responsiveness to tour package management and customised functionality, every detail was handled professionally.

What impressed us the most was their reasonable pricing, technical expertise, friendly communication and dedicated customer support. They were always available to answer our queries and accommodate our requirements.

Finding such quality website development services at a low cost, especially in Srinagar Garhwal, Uttarakhand, is truly impressive.

We highly recommend CrafWeb Solutions to anyone looking for affordable website development, custom software development and digital business solutions.

Thank you, Team CrafWeb Solutions, for helping us build our digital presence!`,
  },
  {
    name: 'Mahii',
    source: 'https://maps.app.goo.gl/Z9E5JJygJxp9FtGw9',
    rating: '5',
    date: '2026-12-22',
    text: 'Great experience with Crafweb Solution! They understood my vision and created a beautiful, professional website for my thrift store. Excellent work, smooth communication, and highly recommended 🫶🏻 …',
  },
].map((r) => ({ ...r, status: 'Published' }))

// Do not imply that an edited or partial CRM selection is Google's aggregate.
export function matchingSummary(items) {
  if (
    items.length !== googleSnapshot.length ||
    !googleSnapshot.every((r) =>
      items.some((item) =>
        ['source', 'name', 'text', 'rating', 'date', 'status'].every(
          (key) => item[key] === r[key],
        ),
      ),
    )
  )
    return {}
  return { rating: 5, count: 3, checked: '2026-12-23' }
}
