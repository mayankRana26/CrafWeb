import { models as m } from '../models/index.js'
import { today } from '../../shared/resources.js'
export async function overview(req, res) {
  const keys = [
    'leads',
    'students',
    'clients',
    'applications',
    'projects',
    'admissions',
    'jobs',
    'blogs',
  ]
  const counts = await Promise.all(keys.map((k) => m[k].countDocuments()))
  const due = (k) =>
    m[k]
      .find({
        followUp: { $gt: '', $lte: today() },
        status: { $nin: ['Converted', 'Lost', 'Closed', 'Enrolled'] },
      })
      .select('name followUp phone course interest status')
      .sort({ followUp: 1 })
      .limit(10)
      .lean()
  const weekly = (k) =>
    m[k].aggregate([
      { $match: { createdAt: { $gte: new Date(Date.now() - 7 * 86400000) } } },
      {
        $group: {
          _id: {
            $dateToString: {
              format: '%Y-%m-%d',
              date: '$createdAt',
              timezone: 'Asia/Kolkata',
            },
          },
          n: { $sum: 1 },
        },
      },
    ])
  const [sales, academy, totals, leads, admissions, recent, pipeline] =
    await Promise.all([
      due('leads'),
      due('admissions'),
      m.payments.aggregate([
        { $group: { _id: '$status', amount: { $sum: '$amount' } } },
      ]),
      weekly('leads'),
      weekly('admissions'),
      m.leads.find().sort({ createdAt: -1 }).limit(5).lean(),
      m.leads.aggregate([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
    ])
  res.json({
    counts: Object.fromEntries(keys.map((k, i) => [k, counts[i]])),
    sales,
    academy,
    totals: Object.fromEntries(totals.map((a) => [a._id, a.amount])),
    leads,
    admissions,
    recent,
    pipeline,
    today: today(),
  })
}
