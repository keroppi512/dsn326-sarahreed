import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';

const root = resolve(process.cwd());
const port = Number(process.env.PORT || 5173);
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg'
};

const injectSupabaseConfig = async (filePath) => {
  let html = await readFile(filePath, 'utf8');
  html = html.replace('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2', '/vendor/supabase.js');
  if (!html.includes('/*@SUPABASE_CONFIG@*/undefined')) return html;
  const env = {};
  try {
    const raw = await readFile(join(root, '.env'), 'utf8');
    for (const line of raw.split('\n')) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (match) env[match[1]] = match[2].replace(/^["']|["']$/g, '');
    }
  } catch {}
  const config = env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY
    ? JSON.stringify({ url: env.VITE_SUPABASE_URL, anonKey: env.VITE_SUPABASE_ANON_KEY })
    : 'undefined';
  return html.replace('/*@SUPABASE_CONFIG@*/undefined', config);
};

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
    const requestedPath = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
    const relativePath = relative(root, requestedPath);

    if (relativePath.startsWith('..') || relativePath.includes('..' + '\\')) {
      response.writeHead(403);
      response.end('Forbidden');
      return;
    }

    const isHtml = extname(requestedPath) === '.html';
    const body = isHtml
      ? await injectSupabaseConfig(requestedPath)
      : await readFile(requestedPath);
    response.writeHead(200, { 'Content-Type': contentTypes[extname(requestedPath)] || 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404);
    response.end('Not found');
  }
}).listen(port, '0.0.0.0');
