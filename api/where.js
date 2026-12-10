// GET /api/where: the visitor's country from Vercel's IP geolocation header, used to pre-select
// "India" or "Outside India" on the lessons page. Nothing is stored.
export default {
  async fetch(request) {
    const country = (request.headers.get('x-vercel-ip-country') || '').toUpperCase();
    const region = country ? (country === 'IN' ? 'india' : 'abroad') : '';
    return new Response(JSON.stringify({ country, region }), { headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store' } });
  },
};
