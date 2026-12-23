# CrafWeb Solutions · website and CRM

The public website and admin workspace use one Express server and a single MongoDB database. React renders public pages on the server for search engines, then connects the forms in the browser. The CRM loads as a separate React application at `/admin`.

For the existing Netlify domain and Vercel deployment, follow [DEPLOY.md](DEPLOY.md).

## Start on Windows

Install Node.js 24 LTS with npm. Extract this ZIP and open the **CrafWeb** folder in VS Code. Run all commands from the folder containing this README and package.json.

```powershell
node --version
npm.cmd ci
Copy-Item .env.example .env
```

Open the new **.env** in that folder. Set MONGODB_URI to your own connection string. Use a separate database named crafweb. Do not include the brackets in the example below.

```dotenv
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/crafweb?retryWrites=true&w=majority
PORT=4000
SITE_URL=https://crafweb.com
```

Use a database user with read and write access to that database. In Atlas, allow the IP of the machine running Node. Percent-encode reserved characters in your database password. Keep the URI on the server. Never put it in React, a public repository or chat.

```powershell
npm.cmd run admin
npm.cmd run dev
```

- **Admin email** defaults to crafweb.sites@gmail.com. At the prompt enter a new 12–128 character password. Typing stays hidden. Alternatively press Enter to generate a password and save it when shown. This command also resets that account's password and ends its sessions. There is no built-in admin password.
- **Website** opens at [localhost:4000](http://localhost:4000). **CRM** opens at [localhost:4000/admin](http://localhost:4000/admin). **Database check** is at [localhost:4000/api/health](http://localhost:4000/api/health).
- **Development** rebuilds on changes inside frontend, backend or shared. Refresh the browser after a rebuild. Restart after editing .env. Press Ctrl+C to stop.
- On macOS or Linux use `npm ci`, `cp .env.example .env`, then edit .env and run `npm run admin` followed by `npm run dev`. To set up a different account, use `npm run admin -- owner@example.com`. All accounts have full CRM access. Run these commands only on a trusted machine.

**Hindi quick start** — ZIP extract करो और CrafWeb folder खोलो। पहले npm.cmd ci चलाओ। .env.example की copy बनाकर नाम .env रखो। अपना MongoDB URI डालो। npm.cmd run admin से password बनाओ और npm.cmd run dev चलाओ। Frontend और backend दोनों एक ही port पर चलेंगे।

## What the first start creates

The initial import runs once per database, including when you create your admin. Later restarts keep your edits and deletions. No applicant records, staff identities, fake client counts or job vacancies are preloaded.

| Area | Where to manage it | What visitors see |
| --- | --- | --- |
| Products | Publishing → Products | Five display-only projects with original illustrations. You can upload a cover, edit descriptions and set the display order. Each card includes an internal contact link. |
| Courses | Academy → Courses | MERN Stack, Artificial Intelligence, Machine Learning and Data Science. Each course has a syllabus, duration, fees, projects, certificate note and PDF brochure. |
| Admissions | Academy → Admissions | Public course enquiries are recorded with the course slug. Track counselling and enrolment. Create the student record under Students when ready. |
| Blog | Publishing → Blog posts | Drafts are private. Published posts appear on the blog, in the sitemap and among the three latest homepage articles. Each has a direct URL. |
| Careers | Hiring → Job openings | Only Open jobs before or on their closing date in India appear. Publish, edit, close or delete a role. No open jobs shows a message. |
| Candidates | Hiring → Applications | Applicants submit contact details, a short note and an HTTPS CV or portfolio link. Create, read, edit, shortlist or delete applications. Closing or deleting a job preserves existing applications. |
| Sales | Sales → Leads | Project forms create leads. Add notes, update stages and set the next follow-up. The dashboard shows up to ten due records each from sales and admissions. |
| Clients and work | Sales → Clients, Projects, Payments | Internal records are separate from the public Products section. Track delivery, progress, collected amounts, pending balances and refunds. This is a manual ledger. |
| Team and contact | Publishing → Team and Workspace → Settings | Add team profiles and edit the office, email, phone, Google links, homepage title and description. |

### Publish an article

1. Open **Blog posts → New post**. Type a title. The initial slug fills automatically for English titles. For Hindi titles, enter a short lowercase English slug such as `coding-in-srinagar`.
2. Fill the summary, author and category. Add an optional cover using an HTTPS URL or upload a JPEG, WebP or PNG of up to 4 MB. Uploads are converted to WebP and sent to Cloudinary when configured. With no Cloudinary configuration, the app uses MongoDB. Existing media URLs continue to work. Uploads are public even before you publish the draft.
3. Use the formatting toolbar to insert headings, lists, tables and inline images. The Post tab controls placement, tags and cover details. Review the SEO preview and optionally supply a short answer and FAQs. Preview the article, then choose **Save draft** or **Publish**. The public page updates on the next request. Changing a published slug changes the URL, so keep existing slugs stable.
4. Use Edit to change or delete a post. Three starter articles are included about hotel enquiries, a MERN booking project and choosing an AI or data course. Check the article links if you change course slugs.

### Google reviews

The website displays three reviews from the [CrafWeb listing](https://www.google.com/maps?cid=3009223897930881638) checked on 23 December 2026. The database migration replaces the original, unchanged Divine Kalptaru excerpt with the full text and adds two linked records once. The CRM controls publishing. Keep original wording and source links, obtain permission to republish, and update or unpublish entries when Google reviews change. The dated Google rating is hidden if the selection changes.

Without a key, reviews are managed manually. **View Google Maps** opens the listing. **Write a review** uses the link supplied by the business owner. Google may ask visitors to sign in.

For optional live reviews enable Places API (New) in your Google Cloud project, configure billing, restrict the key to the server and API, and set quotas. Add `GOOGLE_PLACES_KEY` in the server environment and restart. The Place ID derived from the supplied link is prefilled in Settings. You can override it using `GOOGLE_PLACE_ID`. Check the first response against your listing. See [Place Details](https://developers.google.com/maps/documentation/places/web-service/place-details) and [attribution rules](https://developers.google.com/maps/documentation/places/web-service/policies).

The reviews panel fetches Google’s selection when configured. It shows author and source links, and does not store API responses in MongoDB. If the request fails, the saved selection remains available. Requests can incur Google charges. Manual entries and the live selection are not combined.

## Alternative production setup on a standalone server

1. Back up the previous deployment. Deploy this whole folder to a Node.js host or VPS. Serve the React pages and API from the same origin. A static-only host cannot run the CRM, database or server rendering.
2. Set the URI, PORT and SITE_URL in the server environment. If your canonical domain is www.crafweb.com, set SITE_URL accordingly. Redirect the other hostname to it at the host. Put HTTPS in front of the server, set `NODE_ENV=production` and set `TRUST_PROXY_HOPS=1` only if a single trusted reverse proxy fronts Node and overwrites the forwarding headers.
3. In the project root run the commands below. The build needs dev dependencies. Run the admin command only when you want to create an account or reset its password.

```sh
npm ci --include=dev
npm run build
npm run admin
npm start
```

4. Use your process manager to keep the server running. If using Nginx, proxy all paths including /api, /media and /brochure to the app and allow uploads of at least 4 MB. Restrict direct access to the upstream port. Do not serve the project root or .env as static files.
5. Check Settings, the map pin, all service and product descriptions, review attribution, certificate terms and course fees before launch. The four courses initially use ₹3,100 per month and six months. The included outlines are editable starting points. Use a brochure link if you prefer your own PDF.
6. Verify /robots.txt, /sitemap.xml and the canonical links. Submit the sitemap for the chosen domain in Search Console. The site includes page-specific social previews, local business, course, service, article and breadcrumb structured data. The redirect table in shared/catalog.js preserves the older service routes, /projects, /design and /hire-me.
7. Check the privacy notice against your business practices. Restrict access to personal information, regularly remove old application data, and maintain database backups. Only open applicant links you trust. Logout revokes sessions for that account. JWT cookies expire after eight hours. Built-in rate limits are in-process, so use an appropriate shared limiter if scaling to several servers.

Enquiries, reminders and payments are tracked in the dashboard. There is no outgoing email, automated WhatsApp, live payment collection or background notification service. The direct WhatsApp button opens a conversation. Uploaded cover images are independent of the content record. Deleting a post does not remove a stored image that other records may still reference.

## Source layout

| Location | Contents |
| --- | --- |
| frontend/src | React pages, CRM forms, charts, public forms, Tailwind and custom CSS |
| frontend/public | Optimised hero artwork, theme script, brand mark and social preview |
| backend/models | Mongoose models and shared schema builder |
| backend/controllers | Individual module controllers, authentication, forms, uploads, brochures and dashboard queries |
| backend/routes | Express routers for each resource |
| backend/services | Initial content, validation, web page data, SEO, Google Places and sanitised Markdown |
| shared/resources.js | Field types, required fields and allowed CRM statuses |
| shared/catalog.js | Services, public metadata and permanent redirects |
| scripts | Build, development server and local admin creation |
| tests | Integration tests using a separate local test database |

All write requests made by the app use the X-CrafWeb header with value 1. CRM endpoints require a signed admin session. Lists use page, q and status query parameters. The dashboard API is /api/admin/overview. Individual resource APIs support GET and POST on /api/admin/{resource} and GET, PATCH and DELETE on /api/admin/{resource}/{id}. Settings is a singleton and only allows reads and updates. The CRM sends the record version with edits to help prevent accidental overwrites.

## Test locally

Run a local MongoDB instance and execute `npm test`. The suite creates a randomly named throwaway database and removes only that database afterwards. It ignores the application URI. The optional TEST_MONGODB_URI must be a local address such as mongodb://127.0.0.1:27017 without a database path. Use a separate local test server, never production.

Troubleshooting — if MongoDB cannot connect, check the Atlas network list, DB username, password escaping and database name. If local admin login fails after a successful password reset, check that NODE_ENV is not set to production on plain HTTP. A blank job board means no job is Open with a valid deadline. A missing public post usually means it is still a Draft.

