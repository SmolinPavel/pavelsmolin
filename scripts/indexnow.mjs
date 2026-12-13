// Ping IndexNow (Bing, Yandex, Seznam, Naver…) with the URLs in the live sitemap.
//   npm run indexnow                       submit every URL
//   npm run indexnow -- --since 2026-12-01 only URLs whose <lastmod> is on/after that date
//   npm run indexnow -- --dry-run          print what would be sent, send nothing
// The key is public by design: it is served at https://pavelsmolin.com/<key>.txt.
const HOST = 'pavelsmolin.com';
const KEY = 'c25412ad89ac72e13dc7a6e9b2c6fa8f';
const SITEMAP = `https://${HOST}/sitemap.xml`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const sinceIdx = args.indexOf('--since');
let since;
if (sinceIdx !== -1) {
  since = new Date(args[sinceIdx + 1] ?? '');
  if (Number.isNaN(since.getTime())) {
    console.error('--since needs an ISO date, e.g. --since 2026-12-01');
    process.exit(1);
  }
}

const res = await fetch(SITEMAP);
if (!res.ok) {
  console.error(`GET ${SITEMAP} -> ${res.status}`);
  process.exit(1);
}
const xml = await res.text();

const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, body]) => ({
  loc: body.match(/<loc>\s*([^<]+?)\s*<\/loc>/)?.[1],
  lastmod: body.match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/)?.[1],
}));
let urlList = entries.map((e) => e.loc).filter(Boolean);
if (since) {
  // URLs without a <lastmod> have no date to compare, so --since leaves them out.
  urlList = entries.filter((e) => e.loc && e.lastmod && new Date(e.lastmod) >= since).map((e) => e.loc);
}

console.log(`${urlList.length} URL(s)${since ? ` with lastmod >= ${since.toISOString()}` : ''} from ${SITEMAP}`);
if (dryRun) {
  for (const url of urlList.slice(0, 10)) console.log(`  ${url}`);
  if (urlList.length > 10) console.log(`  … and ${urlList.length - 10} more`);
  console.log('Dry run: nothing sent.');
  process.exit(0);
}
if (urlList.length === 0) {
  console.log('Nothing to submit.');
  process.exit(0);
}

const submit = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
const body = await submit.text();
console.log(`POST ${ENDPOINT} -> HTTP ${submit.status} ${submit.statusText}${body ? `\n${body}` : ''}`);
// 200 = submitted, 202 = accepted while the key is being verified.
process.exit(submit.status === 200 || submit.status === 202 ? 0 : 1);
