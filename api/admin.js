import { getSql, send, clientKey, hit, peek, clean, safeEqual, readBody } from '../lib/util.js';

const STATUSES = ['New', 'Contacted', 'Pilot running', 'Won', 'Lost'];
const MAX_FAILS = 10;

function csvCell(value) {
  let s = value == null ? '' : String(value);
  // Stop spreadsheet programs from running a cell that starts like a formula.
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}

export function toCsv(rows) {
  const head = ['id', 'created_at', 'clinic', 'owner', 'email', 'phone', 'city', 'monthly_volume', 'status', 'notes'];
  const lines = [head.join(',')];
  for (const r of rows) lines.push(head.map((h) => csvCell(r[h] instanceof Date ? r[h].toISOString() : r[h])).join(','));
  return lines.join('\n');
}

export default async function handler(req, res) {
  const password = process.env.ADMIN_PASSWORD || '';
  if (password.length < 12 || !process.env.DATABASE_URL) {
    return send(res, 503, { error: 'Admin is not configured. Set ADMIN_PASSWORD (12+ characters) and DATABASE_URL.' });
  }

  const failKey = 'adminfail:' + clientKey(req);
  try {
    if ((await peek(failKey)) >= MAX_FAILS) {
      return send(res, 429, { error: 'Too many attempts. Try again in an hour.' });
    }
  } catch {
    return send(res, 503, { error: 'Temporarily unavailable' });
  }

  const auth = String(req.headers.authorization || '');
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token || !safeEqual(token, password)) {
    try { await hit(failKey); } catch { /* ignore */ }
    return send(res, 401, { error: 'Wrong password' });
  }

  const url = new URL(req.url, 'http://localhost');
  const resource = url.searchParams.get('resource') || 'leads';
  const sql = getSql();

  try {
    if (req.method === 'GET' && resource === 'ping') {
      return send(res, 200, { ok: true });
    }

    if (req.method === 'GET' && resource === 'leads') {
      const rows = await sql`
        select id, created_at, clinic, owner, email, phone, city, monthly_volume, status, notes
        from leads order by created_at desc limit 1000`;
      if (url.searchParams.get('format') === 'csv') {
        res.status(200).setHeader('Content-Type', 'text/csv; charset=utf-8');
        return res.send(toCsv(rows));
      }
      return send(res, 200, { leads: rows });
    }

    if (req.method === 'GET' && resource === 'chats') {
      const rows = await sql`
        select session_id, created_at, updated_at, fields, transcript, booked, urgent
        from demo_chats order by updated_at desc limit 200`;
      return send(res, 200, { chats: rows });
    }

    if (req.method === 'PATCH' && resource === 'leads') {
      const body = await readBody(req);
      const id = Number(body?.id);
      const status = body?.status;
      const notes = clean(body?.notes, 2000);
      if (!Number.isInteger(id) || id < 1 || !STATUSES.includes(status)) {
        return send(res, 400, { error: 'Invalid request' });
      }
      const rows = await sql`
        update leads set status = ${status}, notes = ${notes} where id = ${id}
        returning id, status, notes`;
      if (!rows.length) return send(res, 404, { error: 'Lead not found' });
      return send(res, 200, { lead: rows[0] });
    }

    return send(res, 405, { error: 'Method not allowed' });
  } catch {
    return send(res, 500, { error: 'Something went wrong' });
  }
}
