// GET /api/sky: the weather where the visitor is, so the site's sky can match it.
// Location comes from Vercel's IP geolocation headers (city level). Weather comes from MET Norway's
// free Locationforecast API (no key; it asks for an identifying User-Agent and for caching, which we do).
// Returns { ok, sky: clear|cloudy|rain|snow|fog|storm, day, temp °C, cloud %, precip mm/h, wind m/s, city, lat, lon }.
// lat/lon are rounded to 0.1° (about 10 km): enough to place the sun, no more. Nothing is stored about the visitor.
const UA = 'deepthibhaskar.com/1.0 (+https://deepthibhaskar.com)';
const cache = new Map(); // "lat,lon" -> { t, data }, reused while this function instance stays warm
const TTL = 10 * 60e3;

export function skyFromSymbol(code = '') {
  const [base, part] = String(code).split('_');
  const day = part === 'day' ? true : part === 'night' || part === 'polartwilight' ? false : null;
  let sky = 'cloudy';
  if (/thunder/.test(base)) sky = 'storm';
  else if (/snow/.test(base)) sky = 'snow';
  else if (/rain|sleet|drizzle/.test(base)) sky = 'rain';
  else if (base === 'fog') sky = 'fog';
  else if (base === 'clearsky' || base === 'fair') sky = 'clear';
  return { sky, day };
}

const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);

export function parseForecast(j) {
  const now = j?.properties?.timeseries?.[0]?.data;
  if (!now) throw new Error('no data');
  const code = now.next_1_hours?.summary?.symbol_code || now.next_6_hours?.summary?.symbol_code || now.next_12_hours?.summary?.symbol_code || '';
  const d = now.instant?.details || {};
  const t = num(d.air_temperature);
  return {
    ...skyFromSymbol(code),
    temp: t == null ? null : Math.round(t),
    cloud: num(d.cloud_area_fraction) == null ? null : Math.round(d.cloud_area_fraction),
    precip: num(now.next_1_hours?.details?.precipitation_amount),
    wind: num(d.wind_speed),
  };
}

export default {
  async fetch(request) {
    const h = request.headers;
    const lat = parseFloat(h.get('x-vercel-ip-latitude')), lon = parseFloat(h.get('x-vercel-ip-longitude'));
    let city = ''; try { city = decodeURIComponent(h.get('x-vercel-ip-city') || '').slice(0, 60); } catch {}
    const json = (o, cache = 'private, max-age=600') => new Response(JSON.stringify(o), { headers: { 'content-type': 'application/json', 'cache-control': cache } });
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return json({ ok: false }, 'private, no-store');
    const place = { city, lat: +lat.toFixed(1), lon: +lon.toFixed(1) };
    const key = `${place.lat},${place.lon}`, hit = cache.get(key);
    if (hit && Date.now() - hit.t < TTL) return json({ ok: true, ...hit.data, ...place });
    try {
      const r = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${place.lat}&lon=${place.lon}`, {
        headers: { 'user-agent': UA, accept: 'application/json' }, signal: AbortSignal.timeout(3500),
      });
      if (!r.ok) throw new Error(String(r.status));
      const data = parseForecast(await r.json());
      cache.set(key, { t: Date.now(), data }); if (cache.size > 500) cache.delete(cache.keys().next().value);
      return json({ ok: true, ...data, ...place });
    } catch {
      if (hit) return json({ ok: true, ...hit.data, ...place }, 'private, max-age=120'); // slightly old weather beats none
      return json({ ok: false, ...place }, 'private, no-store'); // the place alone still gives the real sun
    }
  },
};
