// node scripts/go-live-tool.mjs <tool-slug> --yes
// Makes one staged free tool public: D1 tools.active=1, rebuild from the live catalogue, commit, push, wait for HTTP 200.
// Public change: run only after the creator's yes. Kits are not touched. Needs a clean repo and wrangler sign-in.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execFileSync, execSync } from 'child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORKER = path.resolve(ROOT, '../repo-clone/leverage-point-capture/worker');
const [slug, flag] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(slug || '') || flag !== '--yes') throw new Error('usage: node scripts/go-live-tool.mjs <tool-slug> --yes');
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' });
const wait = ms => new Promise(r => setTimeout(r, ms));
async function until(what, test) {
  for (let i = 0; i < 40; i++) { if (await test().catch(() => false)) return; await wait(15000); }
  throw new Error(`timed out waiting for ${what}`);
}
if (git('status', '--porcelain').trim()) throw new Error('systemyx-site has uncommitted changes');

execSync(`npx wrangler d1 execute lpc --remote --command "UPDATE tools SET active=1 WHERE slug='${slug}'"`,
  { cwd: WORKER, stdio: 'inherit', env: { ...process.env, CLOUDFLARE_ACCOUNT_ID: 'f726a5f4413406644344aaf24254e62e' } });
await until('the catalogue', async () => (await (await fetch(`https://lpc-api.lpc-api.workers.dev/tools.json?t=${Date.now()}`)).json()).tools.some(t => t.slug === slug));

execSync('npm run build-tools', { cwd: ROOT, stdio: 'inherit' });
const page = path.join(ROOT, 'tools', `${slug}.html`);
if (/paid kit|value-proposition-kit|Value Proposition Kit/i.test(fs.readFileSync(page, 'utf8'))) throw new Error('built page still mentions the kit; not pushed');
git('add', '-A', 'tools', 'videos', 'legal', 'about', 'index.html', 'sitemap.xml', 'robots.txt');
git('commit', '-m', `Live: ${slug}`);
git('push', 'origin', 'HEAD:main');
const url = `https://systemyxventures.com/tools/${slug}.html`;
await until(url, async () => (await fetch(`${url}?t=${Date.now()}`)).status === 200);
console.log(`LIVE 200 ${url}`);
