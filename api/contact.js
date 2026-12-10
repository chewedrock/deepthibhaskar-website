// POST /api/contact: sends contact messages and lesson booking requests to Deepthi by email,
// so her address never appears on the site. The address lives only in Vercel environment variables:
//   CONTACT_TO      where messages go (Deepthi's inbox)
//   CONTACT_FROM    the sender, on a domain verified with Resend, e.g. "Website <website@deepthibhaskar.com>"
//   RESEND_API_KEY  from resend.com (free plan is plenty)
// Spam guards: a hidden honeypot field, a minimum time on the page, size limits and a per-IP rate limit.
const hits = new Map(); // ip -> [timestamps], kept in memory while the function instance is warm

const clean = (v, n) => String(v ?? '').replace(/\r/g, '').slice(0, n).trim();
const json = (status, o) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export default {
  async fetch(request) {
    if (request.method !== 'POST') return json(405, { ok: false });
    let b; try { b = await request.json(); } catch { return json(400, { ok: false, reason: 'bad-request' }); }

    // bots: filled the hidden field, or sent faster than a person can type
    if (b.website || (Number(b.elapsed) || 0) < 2500) return json(200, { ok: true });

    const name = clean(b.name, 120), email = clean(b.email, 200), message = clean(b.message, 5000);
    const kind = b.kind === 'booking' ? 'booking' : 'contact';
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json(400, { ok: false, reason: 'invalid' });
    if (kind === 'contact' && message.length < 2) return json(400, { ok: false, reason: 'invalid' });

    const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
    const now = Date.now(), list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60e3);
    if (list.length >= 5) return json(429, { ok: false, reason: 'slow-down' });
    list.push(now); hits.set(ip, list);

    const { RESEND_API_KEY: key, CONTACT_TO: to, CONTACT_FROM: from } = process.env;
    if (!key || !to || !from) return json(503, { ok: false, reason: 'not-configured' });

    const extra = b.fields && typeof b.fields === 'object'
      ? Object.entries(b.fields).slice(0, 20).map(([k, v]) => `${clean(k, 40)}: ${clean(v, 400)}`).join('\n') : '';
    const country = request.headers.get('x-vercel-ip-country') || '';
    const subject = kind === 'booking' ? `Lesson booking: ${clean(b.fields?.Lesson, 80) || name}` : `Website message from ${name}`;
    const text = [extra, extra && '', message, '', `${name}`, `${email}`, country && `(sent from ${country})`].filter((x) => x !== undefined && x !== false).join('\n');

    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
        body: JSON.stringify({ from, to: to.split(',').map((s) => s.trim()), reply_to: email, subject, text }),
        signal: AbortSignal.timeout(8000),
      });
      if (!r.ok) return json(502, { ok: false, reason: 'send-failed' });
      return json(200, { ok: true });
    } catch {
      return json(502, { ok: false, reason: 'send-failed' });
    }
  },
};
