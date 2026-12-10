// GET /api/availability: free lesson slots from Deepthi's Google Calendar, as "free / not free" only.
//
// Reads the calendar's private iCal address (Google Calendar > Settings > the calendar >
// "Secret address in iCal format") from the GCAL_ICS_URL environment variable on Vercel.
// Event titles, places and notes never leave this function: the browser only gets a list of free start times.
//
// Rules: India working hours 09:00 to 21:00 IST, one-hour slots, the next 14 days,
// no slot less than LEAD_HOURS ahead. Events marked "Free" in Google Calendar don't block time.
import ical from 'node-ical';

const IST = 330 * 60000; // UTC+5:30, no daylight saving
const OPEN = 9, CLOSE = 21, DAYS = 14, LEAD_HOURS = 12, SLOT_MIN = 60;

const pad = (n) => String(n).padStart(2, '0');
const istDate = (ms) => { const d = new Date(ms + IST); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`; };
const istMidnight = (ms) => { const d = new Date(ms + IST); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - IST; };

export function freeSlots(busy, now = Date.now()) {
  const first = istMidnight(now), days = [];
  for (let i = 0; i < DAYS; i++) {
    const day = first + i * 864e5, free = [];
    for (let h = OPEN; h < CLOSE; h++) {
      const s = day + h * 36e5, e = s + SLOT_MIN * 60000;
      if (s < now + LEAD_HOURS * 36e5) continue;
      if (busy.some(([bs, be]) => bs < e && be > s)) continue;
      free.push(`${pad(h)}:00`);
    }
    days.push({ date: istDate(day + 12 * 36e5), free });
  }
  return days;
}

export function busyFromIcs(text, now = Date.now()) {
  const from = new Date(istMidnight(now) - 864e5), to = new Date(istMidnight(now) + (DAYS + 1) * 864e5);
  const busy = [];
  for (const ev of Object.values(ical.sync.parseICS(text))) {
    if (ev.type !== 'VEVENT' || ev.status === 'CANCELLED' || ev.transparency === 'TRANSPARENT') continue;
    let list;
    try { list = ical.expandRecurringEvent(ev, { from, to, expandOngoing: true }); } catch { continue; }
    for (const x of list) {
      if (x.isFullDay) {
        // all-day events block the whole India day(s)
        const s = new Date(x.start), e = new Date(x.end || +s + 864e5);
        const ds = Date.UTC(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate()) - IST;
        const de = Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()) - IST;
        busy.push([ds, Math.max(de, ds + 864e5)]);
      } else {
        const s = +new Date(x.start), e = +new Date(x.end || s + 36e5);
        if (e > +from && s < +to) busy.push([s, e]);
      }
    }
  }
  return busy;
}

export default {
  async fetch() {
    const url = process.env.GCAL_ICS_URL;
    const headers = { 'content-type': 'application/json', 'cache-control': 'public, s-maxage=600, stale-while-revalidate=3600' };
    if (!url) return new Response(JSON.stringify({ live: false }), { status: 503, headers: { 'content-type': 'application/json' } });
    try {
      const r = await fetch(url, { headers: { accept: 'text/calendar' } });
      if (!r.ok) throw new Error(`calendar ${r.status}`);
      const now = Date.now();
      const days = freeSlots(busyFromIcs(await r.text(), now), now);
      return new Response(JSON.stringify({ live: true, tz: 'Asia/Kolkata', updated: new Date(now).toISOString(), days }), { headers });
    } catch {
      return new Response(JSON.stringify({ live: false }), { status: 502, headers: { 'content-type': 'application/json' } });
    }
  },
};
