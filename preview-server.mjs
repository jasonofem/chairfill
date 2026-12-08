// Local preview of the public pages and Vercel-style API handlers.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import chat from './api/chat.js';
import lead from './api/lead.js';
import admin from './api/admin.js';

const pages = new Map([['/', 'index.html'], ['/index.html', 'index.html'], ['/privacy', 'privacy.html'], ['/privacy.html', 'privacy.html'], ['/terms', 'terms.html'], ['/terms.html', 'terms.html'], ['/robots.txt', 'robots.txt'], ['/favicon.svg', 'favicon.svg'], ['/founder.jpg', 'founder.jpg'], ['/admin', 'admin/index.html'], ['/admin/', 'admin/index.html']]);
const handlers = new Map([['/api/chat', chat], ['/api/lead', lead], ['/api/admin', admin]]);
http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (handlers.has(pathname)) {
    res.setHeader('Cache-Control', 'no-store');
    res.status = code => { res.statusCode = code; return res; };
    res.send = body => res.end(body);
    try {
      let body = '';
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 32768) { res.statusCode = 413; return res.end('Request too large'); }
      }
      req.body = body;
      await handlers.get(pathname)(req, res);
    } catch {
      if (!res.headersSent) res.statusCode = 500;
      res.end(JSON.stringify({ error: 'Server error' }));
    }
    return;
  }
  const file = pages.get(pathname);
  if (!file || !['GET', 'HEAD'].includes(req.method)) { res.statusCode = 404; return res.end('Not found'); }
  try {
    const data = await readFile(new URL(file, import.meta.url));
    res.setHeader('Content-Type', file.endsWith('.txt') ? 'text/plain; charset=utf-8' : file.endsWith('.svg') ? 'image/svg+xml' : file.endsWith('.jpg') ? 'image/jpeg' : 'text/html; charset=utf-8');
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch { res.statusCode = 500; res.end('Unable to load page'); }
}).listen(3001, '0.0.0.0', () => console.log('MolarPing preview listening on port 3001'));
