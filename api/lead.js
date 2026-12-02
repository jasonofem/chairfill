import { getSql, send, clientKey, hit, clean, readBody } from '../lib/util.js';

const VOLUMES = ['Under 30', '30 to 100', '100 to 250', 'Over 250'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HOURLY_LIMIT = 5;

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Method not allowed' });
  if (!process.env.DATABASE_URL) return send(res, 503, { error: 'Form is not configured yet' });

  const body = await readBody(req);
  if (!body) return send(res, 400, { error: 'Invalid request' });

  // Hidden field that real visitors never fill in. Bots do.
  if (clean(body.website, 200)) return send(res, 200, { ok: true });

  const clinic = clean(body.clinic, 120);
  const owner = clean(body.owner, 120);
  const email = clean(body.email, 200).toLowerCase();
  const phone = clean(body.phone, 40);
  const city = clean(body.city, 120);
  const volume = VOLUMES.includes(body.volume) ? body.volume : null;

  if (!clinic || !owner || !city || !EMAIL_RE.test(email)) {
    return send(res, 400, { error: 'Please complete the clinic name, your name, a valid email and your city.' });
  }

  try {
    const count = await hit('lead:' + clientKey(req));
    if (count > HOURLY_LIMIT) {
      return send(res, 429, { error: 'Too many requests. Please try again later.' });
    }
    const sql = getSql();
    await sql`
      insert into leads (clinic, owner, email, phone, city, monthly_volume)
      values (${clinic}, ${owner}, ${email}, ${phone || null}, ${city}, ${volume})`;
  } catch {
    return send(res, 500, { error: 'Something went wrong. Please try again.' });
  }

  return send(res, 200, { ok: true });
}
