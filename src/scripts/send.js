// Sends a form to /api/contact and shows the result next to the button. No email address is exposed.
const started = performance.now();
const words = {
  sending: 'Sending…',
  ok: 'Thank you. Your message is on its way, and Deepthi will reply by email.',
  invalid: 'Please check your name and email address.',
  'slow-down': 'Too many messages in a short time. Please try again in a few minutes.',
  'not-configured': 'The message form isn’t switched on yet. Please try again soon.',
  fail: 'Sorry, that didn’t go through. Please try again in a moment.',
};
export async function send(form, kind, fields, message) {
  const f = new FormData(form), status = form.querySelector('.f-status'), btn = form.querySelector('button[type=submit]');
  const say = (k, cls) => { if (status) { status.textContent = words[k] || words.fail; status.dataset.state = cls; } };
  btn.disabled = true; say('sending', 'busy');
  try {
    const r = await fetch('/api/contact', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ kind, name: f.get('name'), email: f.get('email'), message: message ?? f.get('message'), fields, website: f.get('website'), elapsed: performance.now() - started }),
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.ok) { say('ok', 'ok'); form.reset(); form.classList.add('sent'); }
    else { say(j.reason in words ? j.reason : 'fail', 'err'); }
  } catch { say('fail', 'err'); }
  btn.disabled = false;
}
