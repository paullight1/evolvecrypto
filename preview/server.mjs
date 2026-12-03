import { partnerStyle } from './brand.mjs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { assets, quote } from './market.mjs';

export function createPreview(env = process.env) {
  const name = (env.BRAND_NAME ?? 'EvolveCrypto').trim();
  const palettes = { jade: '#0b674d', indigo: '#414ea1', plum: '#813e6c' };
  const theme = env.BRAND_THEME ?? 'jade';
  if (!name || [...name].length > 40 || !Object.hasOwn(palettes, theme)) throw Error('Set a name of 1–40 characters and a supported BRAND_THEME.');
  const { accent, logo } = partnerStyle(env, palettes[theme]);
  const files = new Map([['/', ['index.html', 'text/html']], ['/app.js', ['app.js', 'text/javascript']], ['/style.css', ['style.css', 'text/css']]]);
  return createServer(async (req, res) => {
    let path;
    try { path = new URL(req.url, 'http://localhost'); }
    catch { res.writeHead(400).end(); return; }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Security-Policy', "default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'");
    const json = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify(data));
    };
    if (req.method !== 'GET') return json(405, { error: 'Use GET.' });
    if (req.url === '/brand-logo.png' && logo) {
      res.writeHead(200, { 'Content-Type': 'image/png' }).end(logo); return;
    }
    if (path.pathname === '/api/market') return json(200, { name, accent, hasLogo: Boolean(logo), assets });
    if (path.pathname === '/api/quote') {
      try { return json(200, quote(...['from','to','amount'].map(key => path.searchParams.get(key) ?? ''))); }
      catch (error) { return json(400, { error: error.message }); }
    }
    const file = files.get(path.pathname);
    if (!file) return json(404, { error: 'Page not found.' });
    try {
      const body = await readFile(new URL('./public/' + file[0], import.meta.url));
      res.writeHead(200, { 'Content-Type': file[1] + '; charset=utf-8' });
      res.end(body);
    } catch { json(500, { error: 'Could not load this page.' }); }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  createPreview().listen(Number(process.env.PORT ?? 4100), process.env.HOST ?? '127.0.0.1');
}
