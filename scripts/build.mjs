import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const outputDirectory = 'dist';

mkdirSync(outputDirectory, { recursive: true });
cpSync('vendor', `${outputDirectory}/vendor`, { recursive: true, force: true });

const env = {};
try {
  for (const line of readFileSync('.env', 'utf8').split('\n')) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match) env[match[1]] = match[2].replace(/^["']|["']$/g, '');
  }
} catch {}

const config = env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY
  ? JSON.stringify({ url: env.VITE_SUPABASE_URL, anonKey: env.VITE_SUPABASE_ANON_KEY })
  : 'undefined';

let html = readFileSync('index.html', 'utf8');
html = html.replace('/*@SUPABASE_CONFIG@*/undefined', config);
html = html.replace('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2', './vendor/supabase.js');

writeFileSync(`${outputDirectory}/index.html`, html);
cpSync('rail', `${outputDirectory}/rail`, { recursive: true, force: true });
cpSync('.nojekyll', `${outputDirectory}/.nojekyll`, { force: true });

console.log('Static preview files are ready in dist');
