# Ayush Srivastav

Portfolio for ayushsrivastav.com. React and Motion, with static HTML generated at build time. The project list in src/content.ts drives the rail, search, project sheets and footer. The Engineering Scale gallery lives at /engineering-scale/ and uses images from the existing atlas Worker.

Use Node 24 and npm ci. Run npm run dev for development, npm run build to typecheck and prerender, and npm run preview to inspect the production output. For npm test, install Chromium with npx playwright install chromium or set CHROMIUM to the executable. The smoke suite mocks external websites by default. Set URL to the deployed origin for a live check.

Deploy using npm run deploy after authenticating Wrangler to the account that owns july3. The asset directory is dist. Do not check in credentials, generated builds or local dependencies.
