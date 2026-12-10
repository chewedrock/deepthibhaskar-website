// GET /api/sky: the weather where the visitor is, so the site's sky can match it.
// Location comes from Vercel's IP geolocation headers (city level). Weather comes from MET Norway's
// free Locationforecast API (no key; it asks for an identifying User-Agent). Nothing is stored.
// Returns { ok, sky: clear|cloudy|rain|snow|fog|storm, day, temp °C, cloud %, precip mm/h, wind m/s, city, lat, lon }.
// lat/lon are rounded to 0.1° (about 10 km): enough to place the sun, no more.
const UA = 'deepthibhaskar.com/1.0 (+https://deepthibhaskar.com)';

export function skyFromSymbol(code = '') {
  const [base, part] = code.split('_');
  const day = part === 'day' ? true : part === 'night' || part === 'polartwilight' ? false : null;
  let sky = 'cloudy';
  if (/thunder/.test(base)) sky = 'storm';
  else if (/snow/.test(base)) sky = 'snow';
  else if (/rain|sleet|drizzle/.test(base)) sky = 'rain';
  else if (base === 'fog') sky = 'fog';
  else if (base === 'clearsky' || base === 'fair') sky = 'clear';
  return { sky, day };
}

export default {
  async fetch(request) {
    const h = request.headers;
    const lat = parseFloat(h.get('x-vercel-ip-latitude')), lon = parseFloat(h.get('x-vercel-ip-longitude'));
    const city = decodeURIComponent(h.get('x-vercel-ip-city') || '');
    const json = (o, cache = 'private, max-age=600') => new Response(JSON.stringify(o), { headers: { 'content-type': 'application/json', 'cache-control': cache } });
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return json({ ok: false }, 'private, no-store');
    try {
      const r = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat.toFixed(2)}&lon=${lon.toFixed(2)}`, { headers: { 'user-agent': UA, accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      const now = j.properties.timeseries[0].data;
      const code = now.next_1_hours?.summary?.symbol_code || now.next_6_hours?.summary?.symbol_code || '';
      const d = now.instant.details;
      return json({
        ok: true, ...skyFromSymbol(code), city, lat: +lat.toFixed(1), lon: +lon.toFixed(1),
        temp: Math.round(d.air_temperature), cloud: Math.round(d.cloud_area_fraction ?? 50),
        precip: now.next_1_hours?.details?.precipitation_amount ?? null, wind: d.wind_speed ?? null,
      });
    } catch {
      return json({ ok: false, city, lat: +lat.toFixed(1), lon: +lon.toFixed(1) }, 'private, no-store');
    }
  },
};
