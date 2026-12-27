// Runs on every deploy: lists the videos in videos/<page>/ and writes js/videos.js,
// so any video added to a folder shows up on that page.
import {readdirSync, writeFileSync} from 'node:fs';
import {join, relative, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const byName = new Intl.Collator('en', {numeric: true, sensitivity: 'base'}).compare; // 2 before 10
const videos = {};

for (const folder of readdirSync(join(root, 'videos'), {withFileTypes: true})) {
  if (!folder.isDirectory()) continue;
  const dir = join(root, 'videos', folder.name);
  videos[folder.name] = readdirSync(dir, {recursive: true, withFileTypes: true})
    .filter(f => f.isFile() && !f.name.startsWith('.') && /\.(mp4|m4v|webm|mov|ogg)$/i.test(f.name))
    .map(f => relative(root, join(f.parentPath, f.name)))
    .sort(byName)
    .map(path => path.split(sep).map(encodeURIComponent).join('/'));
  console.log(`videos/${folder.name}: ${videos[folder.name].length} video(s)`);
}

writeFileSync(join(root, 'js/videos.js'), 'window.videoFiles=' + JSON.stringify(videos, null, 1) + ';\n');
