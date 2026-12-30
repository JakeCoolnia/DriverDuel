// Draws the README's "Latest" and "Downloads" badges from this repo's releases into ./badges.
// If GitHub can't be read, it stops with an error and the published badges stay as they were.
import { mkdirSync, writeFileSync } from 'node:fs';

const releases = [];
for (let page = 1; ; page++) {
  const res = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/releases?per_page=100&page=${page}`, {
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const list = await res.json();
  releases.push(...list);
  if (list.length < 100) break;
}
const live = releases.filter((r) => !r.draft && !r.prerelease);
if (!live.length) throw new Error('No releases found');

// Installers only: the app also fetches latest.yml and .blockmap files when it checks for updates.
const downloads = live.flatMap((r) => r.assets).filter((a) => a.name.endsWith('.exe')).reduce((sum, a) => sum + a.download_count, 0);

/** A badge in the same style as the README's shields.io ones (for-the-badge). */
function badge(label, value, labelColor, color) {
  const length = (text, perLetter) => Math.round([...text].reduce((w, c) => w + ('.,'.includes(c) ? 0.6 : 'LATES'.includes(c) ? 0.85 : 1) * perLetter, 0));
  const [a, b] = [length(label, 9), length(value, 8.4)];
  const [left, right] = [a + 24, b + 24];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${left + right}" height="28" role="img" aria-label="${label}: ${value}"><title>${label}: ${value}</title>
<g shape-rendering="crispEdges"><path fill="${labelColor}" d="M0 0h${left}v28H0z"/><path fill="${color}" d="M${left} 0h${right}v28H${left}z"/></g>
<g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="10"><text x="${left / 2}" y="17.5" textLength="${a}">${label}</text><text x="${left + right / 2}" y="17.5" font-weight="bold" fill="#0d1117" textLength="${b}">${value}</text></g></svg>
`;
}

mkdirSync('badges', { recursive: true });
writeFileSync('badges/latest.svg', badge('LATEST', live[0].tag_name.toUpperCase(), '#1d2333', '#4aa8ff'));
writeFileSync('badges/downloads.svg', badge('DOWNLOADS', downloads.toLocaleString('en'), '#1d2333', '#ff8a3d'));
console.log(`${live[0].tag_name}, ${downloads} installer downloads`);
