# deepthibhaskar.com

One-page website for Deepthi Bhaskar, singer, performer and facilitator. Built with [Astro](https://astro.build), deployed on Vercel.

- Edit text: `src/data/site.js`
- Layout and styles: `src/pages/index.astro`
- Images: `public/media/`
- Fonts (self-hosted, SIL Open Font License): Archivo Black, Titillium Web

```sh
npm install
npm run dev     # local preview
npm run build   # static output in dist/
```

The site is self-contained (no environment variables or account-specific settings), so the repo can be transferred to another GitHub account and imported into another Vercel account as is.

## Lesson availability (Google Calendar)

`/api/availability` (a Vercel Function in `api/`) reads Deepthi's calendar and returns only free start times:
09:00 to 21:00 India time, one-hour slots, the next 14 days. Event titles and details never reach the browser.

To connect it: in Google Calendar open Settings, pick the calendar, copy **Secret address in iCal format**,
and add it in Vercel as the environment variable `GCAL_ICS_URL` (Production), then redeploy.
Events marked "Free" don't block time; all-day "Busy" events block the whole day.
Until it's set, the page shows the usual week from `src/data/lessons.js`.

`/api/where` uses Vercel's IP country to pre-select "India" or "Outside India" on the lessons page.
