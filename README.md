# WARSH TOOLS v2

## What's included
- Responsive dark/light website homepage
- 20 working browser-based tool interfaces
- 20 individual SEO landing pages in `tools/`
- Blog starter page with three original guides
- Contact page (email placeholder; no backend form)
- Privacy and Terms starter pages
- `sitemap.xml` and `robots.txt` (domain placeholders must be replaced)
- Deep links from SEO pages to the selected working tool

## Run locally
Open the folder in VS Code and use Live Server, or run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Before launch — required
1. Replace `YOUR-DOMAIN.example` in every canonical URL, sitemap and robots.txt with your real domain.
2. Replace `replace-this@example.com` and `hello@warshtools.example` with an email address you control.
3. Review Privacy Policy and Terms so they accurately describe the actual site, analytics, advertising and data processing.
4. Test each tool with sample files on desktop and mobile.
5. PDF tools use PDF-Lib and PDF.js from cdnjs; QR generation uses QRCode.js from cdnjs. These need internet access.
6. Add Google Search Console after deployment and submit `/sitemap.xml`.
7. Do not add API keys to frontend JavaScript. Use a server-side secret store for any future AI API.

## Cloudflare Pages deployment
1. Create a GitHub repository and upload the contents of this folder (not the ZIP itself).
2. In Cloudflare Dashboard, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository.
4. For a plain static site, leave build command blank and set output directory to `/` (or the repository root as the dashboard accepts).
5. Deploy, then add your custom domain under the Pages project settings.
6. After DNS and HTTPS are active, replace placeholder domains in canonical URLs, sitemap and robots.txt, then redeploy.

Cloudflare's dashboard labels may change. Follow the current on-screen instructions.

## Limitations
This is a starter project, not a guarantee of search ranking, AdSense approval, income or legal compliance. SEO pages are concise starting points; improve them with genuinely useful original content and test tool functionality before seeking indexing.
