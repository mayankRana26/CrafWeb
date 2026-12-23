import { googleSnapshot as reviews } from './reviewSnapshot.js'
import { localPosts } from './localPosts.js'
import { blogs } from './starterPosts.js'
import mongoose from 'mongoose'
import { models } from '../models/index.js'
const products = [
  [
    'UKYRO',
    'Mobility',
    'A shared ride platform where drivers publish trips, travellers find a route and passengers choose their seat.',
  ],
  [
    'Kridha Tour and Travels',
    'Travel',
    'A tour catalogue that brings destinations, itineraries and group enquiries together for travellers planning a Himalayan trip.',
  ],
  [
    'Virasat Hotel',
    'Hospitality',
    'A hotel and restaurant website for browsing rooms, exploring the food menu and sending a booking request.',
  ],
  [
    'Divine Kalptaru',
    'Wellness',
    'A yoga school website that helps students compare programmes and connect with instructors.',
  ],
  [
    'Rentify',
    'Marketplace',
    'A marketplace for listing items for sale or rent, browsing availability and managing enquiries.',
  ],
].map(([name, category, summary], order) => ({
  name,
  category,
  summary,
  order: order + 1,
  status: 'Published',
}))
const courses = [
  [
    'MERN Stack',
    'mern-stack',
    'Build a web app from the first HTML page to a deployed API. Learn how the browser, server and database work together.',
    [
      'HTML, CSS Grid and responsive layouts',
      'JavaScript, the DOM and asynchronous code',
      'React components, routing and state',
      'Node.js and Express APIs',
      'MongoDB, authentication and validation',
      'Testing and deploying a booking platform',
    ],
    'Build a full-stack booking app and prepare a portfolio for junior frontend and MERN developer roles.',
  ],
  [
    'Artificial Intelligence',
    'artificial-intelligence',
    'Use Python and AI tools to build assistants that work with data you can check.',
    [
      'Python and problem solving',
      'Working with datasets and APIs',
      'Search, reasoning and AI fundamentals',
      'Language models and prompt design',
      'Retrieval, source checks and evaluation',
      'Build and test a document assistant',
    ],
    'Build an FAQ assistant that cites its sources. Explore entry-level AI application development.',
  ],
  [
    'Machine Learning',
    'machine-learning',
    'Train models on practical datasets, measure errors and learn when predictions are useful.',
    [
      'Python and NumPy',
      'Cleaning and exploring data',
      'Regression and classification',
      'Clustering and feature engineering',
      'Validation, model selection and bias',
      'Publish a prediction API',
    ],
    'Create a demand forecasting project and learn the foundations for ML internships.',
  ],
  [
    'Data Science',
    'data-science',
    'Turn spreadsheets and databases into business decisions with Python, SQL and visual reporting.',
    [
      'Python and spreadsheets',
      'SQL filters, joins and grouping',
      'Pandas and missing data',
      'Statistics and sampling',
      'Visualisation and dashboards',
      'Present a sales analysis',
    ],
    'Create a sales dashboard and a written analysis for a junior data analyst portfolio.',
  ],
].map(([title, slug, summary, modules, outcomes]) => ({
  title,
  slug,
  summary,
  syllabus: modules.join('\n'),
  outcomes,
  duration: '6 months',
  fees: '₹3,100 / month',
  certificate: 'Course completion certificate from CrafWeb Coding Academy',
  status: 'Published',
}))
const settings = [
  {
    name: 'CrafWeb Solutions',
    email: 'crafweb.sites@gmail.com',
    phone: '+91 7465065665',
    address:
      'City Center Complex, 2nd Floor, Srinagar Garhwal, Uttarakhand 246174',
    instagram: 'https://www.instagram.com/crafweb',
    maps: 'https://www.google.com/maps?cid=3009223897930881638',
    reviewLink:
      'https://www.google.com/maps/place//@30.2233317,78.790553,17z/data=!3m1!4b1!4m3!3m2!1s0x3909a5d242ac0e49:0x29c2e9310dc95a66!12e1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
    placeId: 'ChIJSQ6sQtKlCTkRZlrJDTHpwik',
    metaTitle: 'Web Development & Coding Academy in Srinagar Garhwal | CrafWeb',
    description:
      'CrafWeb Solutions builds websites, booking systems and custom software in Srinagar Garhwal, Uttarakhand. Learn MERN, AI, machine learning and data science locally.',
  },
]
const reviewId = (index) =>
  new mongoose.Types.ObjectId((301 + index).toString(16).padStart(24, '0'))

async function installReviews(init) {
  // Update only the untouched starter excerpt. Never resurrect an unpublished
  // or deleted review, or overwrite a review that an editor has changed.
  await models.reviews.updateOne(
    {
      _id: reviewId(0),
      name: reviews[0].name,
      text: 'As a yoga instructor at Divine Kalptaru, I had a wonderful experience working with CrafWeb Solutions for our website development.',
      source: settings[0].maps,
      rating: '5',
      date: '2026-12-21',
      status: 'Published',
    },
    {
      $set: { text: reviews[0].text, source: reviews[0].source },
      $inc: { __v: 1 },
    },
  )
  for (const [index, row] of reviews.entries()) {
    if (!index || (await models.reviews.exists({ source: row.source })))
      continue
    await models.reviews.updateOne(
      { _id: reviewId(index) },
      {
        $setOnInsert: { ...row, createdAt: new Date(), updatedAt: new Date() },
      },
      { upsert: true, timestamps: false },
    )
  }
  await init.updateOne(
    { _id: 'google-reviews-dec23-v1' },
    { $setOnInsert: { installed: new Date() } },
    { upsert: true },
  )
}

export async function seed() {
  const init = mongoose.connection.collection('installations')
  if (await init.findOne({ _id: 'google-reviews-dec23-v1' })) return
  if (!(await init.findOne({ _id: 'local-guides-v1' })))
    await installGuides(init)
  await installReviews(init)
}

async function installGuides(init) {
  if (!(await init.findOne({ _id: 'v2' }))) await seedOriginal(init)
  for (const post of localPosts) {
    const now = new Date()
    await models.blogs.updateOne(
      { slug: post.slug },
      {
        $setOnInsert: {
          ...post,
          author: 'CrafWeb Team',
          status: 'Published',
          publishedAt: now,
          createdAt: now,
          updatedAt: now,
        },
      },
      { upsert: true, timestamps: false },
    )
  }
  await init.updateOne(
    { _id: 'local-guides-v1' },
    { $setOnInsert: { installed: new Date() } },
    { upsert: true },
  )
}
async function seedOriginal(init) {
  for (const [key, rows] of Object.entries({
    settings,
    products,
    courses,
    reviews,
    blogs,
  })) {
    for (const [i, row] of rows.entries()) {
      await models[key].updateOne(
        {
          _id: new mongoose.Types.ObjectId(
            (
              ['settings', 'products', 'courses', 'reviews', 'blogs'].indexOf(
                key,
              ) *
                100 +
              i +
              1
            )
              .toString(16)
              .padStart(24, '0'),
          ),
        },
        { $setOnInsert: { ...row } },
        { upsert: true },
      )
    }
  }
  await init.updateOne(
    { _id: 'v2' },
    { $setOnInsert: { installed: new Date() } },
    { upsert: true },
  )
}
