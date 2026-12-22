export const services = [
  [
    'web-development',
    'Website development',
    'Turn searches into direct enquiries with a fast website for your hotel, school, shop or travel business.',
    'Make rooms, menus and packages easy to compare on a phone. We organise your content around the questions customers ask before they call.',
    [
      'Mobile-first layouts',
      'Booking and WhatsApp enquiries',
      'Search-friendly pages and analytics setup',
    ],
  ],
  [
    'custom-software',
    'Software development',
    'Replace scattered spreadsheets with one place for bookings, orders, teams and payments.',
    'We map one real order from beginning to end, then build screens for each person who handles it. Your team can review the workflow before rollout.',
    [
      'Role-based dashboards',
      'CRM and order management',
      'Import and export tools',
    ],
  ],
  [
    'ai-automation',
    'Automation & AI',
    'Answer common questions and turn incoming messages into tasks for your team.',
    'We start with examples your staff already handles, define when a person needs to step in, then measure the results on a small pilot.',
    ['Document search', 'Enquiry classification', 'Human review and reporting'],
  ],
  [
    'app-development',
    'Android app development',
    'Give customers and staff a mobile experience for orders, appointments or ride bookings.',
    'Map the steps that need to work on the move, test a prototype with your team and plan a release around the devices they use.',
    ['Mobile prototypes', 'Accounts and notifications', 'API integration'],
  ],
  [
    'ui-ux-design',
    'UI/UX design',
    'Help people find a room, book a seat or submit a form without losing their place.',
    'We work through your key customer journey, identify confusing steps and test new screens before development starts.',
    ['User flows', 'Interactive prototypes', 'Reusable design components'],
  ],
  [
    'local-seo',
    'Local SEO',
    'Help people in Srinagar Garhwal discover your business, check your services and contact you.',
    'We review the local searches that fit your work and align the information across your website and business profile.',
    ['Business profile audit', 'Local service pages', 'Search Console setup'],
  ],
  [
    'school-website',
    'School website',
    'A clear school website for admissions, notices, fees, events and parent enquiries.',
    'We organise your school information so parents find admission details, class information and contact options quickly on a phone.',
    ['Admission enquiry form', 'Notice board and events', 'Gallery, results and fee information'],
  ],
  [
    'lms',
    'LMS development',
    'Run classes online with lessons, assignments, tests and student progress in one place.',
    'We map how your teachers and students already work, then build a learning platform that fits your batches and courses.',
    ['Courses, videos and notes', 'Tests and assignments', 'Student progress and certificates'],
  ],
  [
    'digital-marketing',
    'Digital marketing',
    'One team for search, ads, social media and content, so more local customers find and contact you.',
    'We set a monthly plan around your goal, run the channels together and report enquiries, not just clicks.',
    [
      'Local SEO and Google Business Profile',
      'Google Ads and Meta (Facebook and Instagram) ads',
      'Social media management and reels',
      'Content, blogs and website copy',
      'WhatsApp and email campaigns',
      'Branding, logo and creatives',
      'Lead tracking and monthly reports',
    ],
  ],
].map(([slug, title, summary, detail, features]) => ({
  slug,
  title,
  summary,
  detail,
  features,
}))
export const pages = {
  '/': [
    'CrafWeb Solutions',
    'Software development and coding classes in Srinagar Garhwal.',
  ],
  '/services': [
    'Software development services in Srinagar Garhwal',
    'Choose a school website, software, Android app, automation, LMS, SEO or digital marketing project for your business in Uttarakhand.',
  ],
  '/products': [
    'Website and app projects in Uttarakhand',
    'Explore five projects spanning local mobility, travel, hospitality, education and marketplaces.',
  ],
  '/academy': [
    'Coding classes in Srinagar Garhwal',
    'Study MERN Stack, Artificial Intelligence, Machine Learning or Data Science at CrafWeb Coding Academy in Srinagar Garhwal, Uttarakhand.',
  ],
  '/blog': [
    'Web development and coding guides from Srinagar Garhwal',
    'Read practical notes on software, business websites and learning to code from our team in Srinagar Garhwal.',
  ],
  '/careers': [
    'Careers at CrafWeb',
    'View current openings and apply to work with the CrafWeb team in Srinagar Garhwal.',
  ],
  '/contact': [
    'Contact CrafWeb Solutions in Srinagar Garhwal',
    'Discuss a website, ask about a course or visit our office at City Center Complex in Srinagar Garhwal.',
  ],
  '/about': [
    'Our software studio in Srinagar Garhwal',
    'Meet the software studio and coding academy based in Srinagar Garhwal, Uttarakhand.',
  ],
  '/reviews': [
    'Google reviews',
    'Read customer feedback on CrafWeb Solutions and share your experience on Google Maps.',
  ],
  '/privacy': [
    'Privacy notice',
    'How CrafWeb handles enquiries, applications and website data.',
  ],
}
export const redirects = {
  '/projects': '/products',
  '/portfolio': '/products',
  '/hire-me': '/contact',
  '/design': '/services/ui-ux-design',
  '/courses': '/academy',
  '/blogs': '/blog',
  '/services/frontend-development': '/services/web-development',
  '/services/backend-development': '/services/custom-software',
  '/services/frontend-design': '/services/ui-ux-design',
  '/services/desktop-apps': '/services/custom-software',
  '/services/portfolio-branding': '/services/ui-ux-design',
  '/services/business-support': '/services/custom-software',
}
