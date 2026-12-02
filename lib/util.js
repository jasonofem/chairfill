import { neon } from '@neondatabase/serverless';
import { createHash, timingSafeEqual } from 'node:crypto';

let _sql;
export function getSql() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set');
  if (!_sql) _sql = neon(process.env.DATABASE_URL);
  return _sql;
}

export function send(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8');
  res.send(JSON.stringify(body));
}

export function clientKey(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const ip = fwd || req.socket?.remoteAddress || 'unknown';
  const salt = process.env.RATE_SALT || process.env.ADMIN_PASSWORD || 'chairfill';
  return createHash('sha256').update(salt + '|' + ip).digest('hex').slice(0, 24);
}

/** Counts one hit for `key` in a rolling one-hour window. Returns the new count. */
export async function hit(key, windowSql = '1 hour') {
  const sql = getSql();
  const rows = await sql`
    insert into rate_limits (key, count, expires_at)
    values (${key}, 1, now() + interval '1 hour')
    on conflict (key) do update set
      count = case when rate_limits.expires_at < now() then 1 else rate_limits.count + 1 end,
      expires_at = case when rate_limits.expires_at < now() then now() + interval '1 hour' else rate_limits.expires_at end
    returning count`;
  if (Math.random() < 0.02) {
    sql`delete from rate_limits where expires_at < now() - interval '1 day'`.catch(() => {});
  }
  return Number(rows[0].count);
}

export async function peek(key) {
  const sql = getSql();
  const rows = await sql`select count from rate_limits where key = ${key} and expires_at > now()`;
  return rows.length ? Number(rows[0].count) : 0;
}

export function clean(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

export function safeEqual(a, b) {
  const ha = createHash('sha256').update(String(a)).digest();
  const hb = createHash('sha256').update(String(b)).digest();
  return timingSafeEqual(ha, hb);
}

export async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch { return null; }
  }
  return null;
}
