// Fails if any sentence or link from the live site is missing from the new build.
// Snapshot: node scripts/verify-content.mjs --write (run on the live/main build). Check: node scripts/verify-content.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = 'dist';
const file = 'scripts/content-baseline.json';
const pages = readdirSync(dist, { recursive: true }).map((p) => p.replaceAll('\\', '/')).filter((p) => p.endsWith('.html')).sort(); // baseline keys use /, also on Windows
const read = (p) => readFileSync(join(dist, p), 'utf8').replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, ' ');
const words = (html) => html.replace(/<[^>]+>/g, '\n').split('\n').map((s) => s.replace(/\s+/g, ' ').trim()).filter((s) => s.length > 1);
const links = (html) => [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((m) => m[1]);
const now = Object.fromEntries(pages.map((p) => [p, { text: [...new Set(words(read(p)))], links: [...new Set(links(read(p)))] }]));

if (process.argv.includes('--write')) {
  writeFileSync(file, JSON.stringify(now, null, 1));
  console.log(`saved ${pages.length} pages to ${file}`);
} else {
  let missing = 0;
  // Owner asked (2026-12-28) for LingoMingle to take VektorDeck's highlighted slot.
  const replaced = new Set([
    'CrashScope and EasyFlix are released Windows products; VektorDeck is a public-source local-AI release. Their release and validation evidence makes them the clearest first examples.',
    'CrashScopeとEasyFlixはWindows製品として公開済み。VektorDeckはローカルAI向けの公開ソースリリースです。リリースと検証の根拠が明確な3つを最初に紹介します。',
    '03 · Local AI workstation', '03 · ローカルAIワークステーション',
    // 2026-12-29, owner asked for a clean-up: same facts, shorter; the case study keeps the full hardware list.
    'CrashScope 1.3 is the current development line; CrashScope 1.2.0 remains the public release with a native Windows desktop shell and 266/266 automated tests. Primary AMD validation and genuine second-PC validation on Windows 10 / Intel Core i5-3210M / Intel HD Graphics 4000 both passed; NVIDIA real-hardware validation remains outstanding.',
    // 2026-12-29, LingoMingle joined the home carousel: the same slides, one number further.
    '/ 05', '03 · Developer infrastructure', '04 · Computer vision / resale', '05 · Focused tools', '03 · 開発インフラ', '04 · コンピュータビジョン / リセール', '05 · 小さなツール',
    // 2026-12-29, clean-up of every page: captions that only said "icon" and were cut off, one diagram shown twice in a row, an English word on the Japanese carousel button.
    'ICON · FIELD PIPELINE', 'ICON · CONTROL SURFACE', 'ICON · フィールドパイプライン', 'ICON · コントロールサーフェス', 'Field pipeline', 'store evidence', 'platform / edition', 'matching comps', 'PAUSE',
    // 2026-12-29, owner asked for a moving scene on every slide: the Retro table became a shelf with the same numbers, the small tools show their job.
    'FIELD / DECISION PIPELINE', 'INPUT', 'INVENTORY', 'PRICE EVIDENCE', '49 PHYSICAL COPIES', '48 DIRECTLY READABLE', '55 COMPATIBLE OBS.', 'NOW', 'RAINMETER', 'MANIFEST / MATCH', '− OLD', '+ NEW',
  ]);
  for (const [page, old] of Object.entries(JSON.parse(readFileSync(file, 'utf8')))) {
    const all = now[page] ? read(page).replace(/<[^>]+>/g, ' ') : ''; // all text, including one-character separators such as ·
    const squash = (s) => s.replace(/\s+/g, '');
    for (const text of old.text) if (!replaced.has(text) && !squash(all).includes(squash(text))) { missing++; console.log(`MISSING ${page}: ${text}`); }
    for (const href of old.links) if (!now[page]?.links.includes(href)) { missing++; console.log(`MISSING LINK ${page}: ${href}`); }
  }
  console.log(missing ? `${missing} missing` : `PASS content preserved on ${pages.length} pages`);
  process.exit(missing ? 1 : 0);
}
