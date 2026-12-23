// A single field map keeps the API validators, Mongo schemas and CRM editors aligned.
const f = (label, type = 'text', required = false, extra = {}) => ({
  label,
  type,
  required,
  ...extra,
})
const req = (label, type) => f(label, type, true)
const select = (label, options) => f(label, 'select', true, { options })
const title = req('Title'),
  name = req('Name'),
  email = req('Email', 'email'),
  phone = req('Phone', 'tel'),
  notes = f('Internal notes', 'textarea'),
  deadline = f('Due date', 'date'),
  followUp = f('Next follow-up', 'date')
const summary = req('Short description', 'textarea'),
  image = f('Cover image URL', 'image')
const status = (...values) => select('Status', values)
const seo = {
  metaTitle: f('SEO title'),
  description: f('Meta description', 'textarea'),
}
const article = {
  title,
  slug: req('URL slug', 'slug'),
  summary,
  image,
  ...seo,
  status: status('Draft', 'Published'),
}
const customer = { name, phone, email: f('Email', 'email') }
const inquiry = {
  ...customer,
  message: f('Message', 'textarea'),
  followUp,
  notes,
}
const amount = req('Amount (₹)', 'number')
const item = (label, singular, fields, show) => ({
  label,
  singular,
  fields,
  show,
})
export const resources = {
  leads: item(
    'Leads',
    'lead',
    {
      ...inquiry,
      interest: req('Project type'),
      budget: f('Budget'),
      status: status(
        'New',
        'Contacted',
        'Follow-up',
        'Interested',
        'Proposal sent',
        'Converted',
        'Lost',
      ),
    },
    ['name', 'interest', 'phone', 'followUp', 'status'],
  ),
  clients: item(
    'Clients',
    'client',
    {
      ...customer,
      company: f('Company'),
      notes,
      status: status('Active', 'Paused', 'Archived'),
    },
    ['name', 'company', 'phone', 'status'],
  ),
  projects: item(
    'Projects',
    'project',
    {
      title,
      client: req('Client'),
      deadline,
      progress: f('Progress (%)', 'number', false, { max: 100 }),
      notes,
      status: status(
        'Planning',
        'In progress',
        'In review',
        'Delivered',
        'On hold',
      ),
    },
    ['title', 'client', 'deadline', 'progress', 'status'],
  ),
  payments: item(
    'Payments',
    'payment',
    {
      name: req('Client or student'),
      reference: req('Invoice or reference'),
      amount,
      deadline,
      notes,
      status: status('Pending', 'Received', 'Refunded'),
    },
    ['name', 'reference', 'amount', 'deadline', 'status'],
  ),
  admissions: item(
    'Admissions',
    'admission',
    {
      ...inquiry,
      course: req('Course'),
      status: status('New', 'Contacted', 'Counselling', 'Enrolled', 'Closed'),
    },
    ['name', 'course', 'phone', 'followUp', 'status'],
  ),
  students: item(
    'Students',
    'student',
    {
      ...customer,
      course: req('Course'),
      batch: f('Batch'),
      joined: f('Start date', 'date'),
      notes,
      status: status('Active', 'Completed', 'Paused', 'Withdrawn'),
    },
    ['name', 'course', 'batch', 'status'],
  ),
  courses: item(
    'Courses',
    'course',
    {
      ...article,
      duration: req('Duration'),
      fees: f('Fee details'),
      syllabus: req('Syllabus · one module per line', 'textarea'),
      outcomes: req('Projects and career paths', 'textarea'),
      certificate: f('Certificate details'),
      brochure: f('Brochure PDF link', 'url'),
    },
    ['title', 'duration', 'fees', 'status'],
  ),
  blogs: item(
    'Blog posts',
    'post',
    {
      ...article,
      category: req('Category'),
      author: req('Author'),
      content: f('Article', 'editor'),
      format: f('Format','select',false,{options:['markdown','rich']}),
      tags: f('Tags'),
      imageAlt: f('Cover image description'),
      featured: f('Featured','checkbox'),
      trending: f('Trending','checkbox'),
      pinned: f('Pinned','checkbox'),
      answer: f('Quick answer','textarea'),
      faqs: f('Questions','faqs'),
    },
    ['title', 'category', 'author', 'status'],
  ),
  jobs: item(
    'Job openings',
    'job',
    {
      title,
      location: req('Location'),
      type: select('Work type', [
        'Full-time',
        'Part-time',
        'Internship',
        'Contract',
      ]),
      summary,
      requirements: req('Responsibilities and qualifications', 'textarea'),
      deadline: f('Apply by (India)', 'date'),
      status: status('Draft', 'Open', 'Closed'),
    },
    ['title', 'location', 'type', 'deadline', 'status'],
  ),
  applications: item(
    'Applications',
    'application',
    {
      name,
      email,
      phone,
      role: req('Role'),
      jobId: f('Job ID'),
      resume: req('CV or portfolio URL', 'url'),
      message: f('Cover note', 'textarea'),
      notes,
      status: status('New', 'Shortlisted', 'Interview', 'Hired', 'Rejected'),
    },
    ['name', 'role', 'email', 'status'],
  ),
  products: item(
    'Products',
    'product',
    {
      name,
      category: req('Industry'),
      summary,
      image,
      order: req('Sort order', 'number'),
      status: status('Draft', 'Published'),
    },
    ['name', 'category', 'order', 'status'],
  ),
  team: item(
    'Team',
    'member',
    {
      name,
      role: req('Role'),
      image,
      summary,
      status: status('Draft', 'Published'),
    },
    ['name', 'role', 'status'],
  ),
  reviews: item(
    'Google reviews',
    'review',
    {
      name: req('Google reviewer'),
      rating: select('Stars', ['5', '4', '3', '2', '1']),
      text: req('Review shared with permission', 'textarea'),
      source: req('Original Google review URL', 'google'),
      date: req('Review date', 'date'),
      status: status('Draft', 'Published'),
    },
    ['name', 'rating', 'date', 'status'],
  ),
  settings: item(
    'Settings',
    'settings',
    {
      name,
      email,
      phone,
      address: req('Office address'),
      instagram: f('Instagram', 'url'),
      maps: req('Google Maps listing', 'google'),
      reviewLink: f('Write a review link', 'google'),
      placeId: f('Google Place ID'),
      ...seo,
    },
    ['name', 'phone', 'email'],
  ),
}
export const groups = {
  Sales: ['leads', 'clients', 'projects', 'payments'],
  Academy: ['admissions', 'students', 'courses'],
  Publishing: ['blogs', 'products', 'team', 'reviews'],
  Hiring: ['jobs', 'applications'],
  Workspace: ['settings'],
}
export const today = () =>
  new Date(Date.now() + 19800000).toISOString().slice(0, 10)
export const isOpen = (job) =>
  job.status === 'Open' && (!job.deadline || job.deadline >= today())
