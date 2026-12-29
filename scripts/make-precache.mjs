/* بيبني ليستة الملفات اللي الـservice worker بيحفظها عشان التطبيق يشتغل من غير نت.
   بيشتغل قبل كل build، فالمقاسات والملفات دايمًا محدّثة. */
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const publicDir = join(root, 'public');

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else out.push('/' + relative(publicDir, full).split('\\').join('/'));
  }
  return out;
}

const files = walk(publicDir).filter((p) => !p.endsWith('/precache.json') && !p.endsWith('/sw.js'));
const audio = files.filter((p) => p.startsWith('/audio/'));
const other = files.filter((p) => !p.startsWith('/audio/'));

const data = {
  version: Date.now().toString(36),
  core: ['/', '/index.html', '/manifest.webmanifest', ...other],
  audio,
};
writeFileSync(join(publicDir, 'precache.json'), JSON.stringify(data));
console.log(`precache: ${data.core.length} core + ${audio.length} audio`);
