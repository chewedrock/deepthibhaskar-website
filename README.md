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

## The visitor's sky

The background follows the visitor's own weather, time of day and season. `/api/sky` takes their city-level
location from Vercel's IP headers and asks MET Norway's free Locationforecast API for the current weather
(no key needed). The page then sets `data-sky` (clear, cloudy, rain, snow, fog, storm), `data-time`
(dawn, day, golden, dusk, night, from the visitor's clock) and `data-season` (by month and hemisphere) on `<html>`.
Preview any mix with e.g. `/?sky=snow&time=night&season=winter` (add `&moon=0.3` to force a moon phase).
The sun's real position for the visitor's place sets dawn / golden hour / dusk / night; cloud cover, rain amount
and wind come from the forecast. Weather refreshes every 15 minutes; the last sky is remembered for 3 hours.

Performance: clouds are pre-painted images in `public/media/clouds/` (one set per light: day, rain, warm, dusk,
night), so nothing is filtered live. Weather draws on two canvases (behind and in front of the page); things in
front can land on the big headings. If a device drops frames, the page draws fewer particles on its own.
