// Build-output scan: no sourcemaps, no secret-shaped strings, no inline scripts, vercel.json headers present.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const files = walk('dist');
const fails = [];

for (const f of files) {
  if (f.endsWith('.map')) fails.push(`sourcemap: ${f}`);
  if (/\.(html|css|js|xml|txt|svg)$/.test(f)) {
    const t = readFileSync(f, 'utf8');
    if (/sourceMappingURL/.test(t)) fails.push(`sourceMappingURL in ${f}`);
    for (const m of t.matchAll(/<script\b[^>]*>/gi)) if (!/\ssrc="\/[^/]/.test(m[0])) fails.push(`inline or off-origin script in ${f}: ${m[0]}`);
    if (/(sk_live|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{30,}|eyJ[A-Za-z0-9_-]{20,}\.|-----BEGIN [A-Z ]*PRIVATE KEY)/.test(t)) fails.push(`secret-shaped string in ${f}`);
    if (/cribl/i.test(t)) fails.push(`employer-target name in ${f}`);
    if (!f.endsWith('.js') && /—/.test(t)) fails.push(`em dash in ${f}`);
  }
}
const cfg = JSON.parse(readFileSync('vercel.json', 'utf8'));
const have = new Set(cfg.headers.flatMap((h) => h.headers.map((x) => x.key)));
for (const k of ['Strict-Transport-Security', 'Content-Security-Policy', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy'])
  if (!have.has(k)) fails.push(`missing header ${k}`);

if (fails.length) { console.error('FAIL\n' + fails.join('\n')); process.exit(1); }
console.log(`OK: ${files.length} files scanned, headers configured, no sourcemaps, inline scripts, secrets, or em dashes.`);
