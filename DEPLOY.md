# CrafWeb production

The existing Netlify project hosts the custom domain and static files. Dynamic requests go through its same-origin proxy to Express on Vercel. The browser always uses relative URLs for forms and CRM sessions.

## Vercel

- Connect the repository root with preset Other and Node 24. The build settings live in vercel.json.
- Set SITE_URL to https://crafweb.com and MONGODB_URI as a sensitive production variable. Use the same database name as the local admin setup. Grant access to the application database and configure the Atlas network access list for your server.
- Use a separate database if enabling previews. Never include .env or passwords in commits.
- After changing environment variables, redeploy. Check the production domain at /api/health and / before pointing Netlify at it.
- On a trusted computer, run npm ci and then npm run admin only for creating or resetting an administrator. The password reset invalidates existing sessions. See README.md for local setup.

### Image storage

- In the Vercel backend's Production settings, set CLOUDINARY_URL as a sensitive variable using the API environment URL from Cloudinary. Redeploy after adding or rotating credentials. Never set it in Netlify or expose it via a client-side variable.
- Signed uploads go into CrafWeb/uploads. The app saves the returned HTTPS address in the article. Draft images also have public URLs. Removing a post does not remove shared images.
- Leave Cloudinary variables unset to use MongoDB locally. Existing /media URLs remain available. Incorrect Cloudinary settings stop uploads instead of silently switching storage.
- Verify by uploading a cover and an inline image from a draft, reopening it and checking Preview. An editor may use JPG, PNG or WebP up to 4 MB per file.

## Netlify

- Keep the existing domain and production branch main. Use the repository root. The production build runs npm run build:netlify and publishes dist/public.
- BACKEND_URL is the stable Vercel production origin including https and without /api. It is public. Database credentials belong only on the backend.
- The build reads the public BACKEND_URL from netlify.toml. It checks the API and homepage before generating the proxy rules. No SPA fallback should point at index.html in the new deployment.
- Verify /, /api/health, /admin, /products, /sitemap.xml and /brochure/mern-stack.pdf after publishing. Check a sign-in and a form submission on the custom domain. The upload limit is 4 MB.
- If both hosts build from the same push, verify their commit IDs match. To roll back, restore the previous matching deployments on both hosts. A deploy rollback does not restore database contents.
- Rate limits in Express use instance memory and may group users behind the same proxy. Use a trusted edge or shared limiter for higher traffic.
