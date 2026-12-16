// Keep media out of git and player traffic on rudacure.com. Only use verified files.
import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

const base = 'https://github.com/kim730127-crypto/rudacure-web/releases/download/brand-films-20261216';
const files = {
  "intro-v1.mp4": "8e6c3608cef8564089c2254b1557ca51756a55232ce54e567ad99e5aa6ed6ec2",
  "rudacure-ko-v2.1.mp4": "06c68a6d70e5e06cf663e8904e7eef83b0d57bee3c3f1cb5340c539456598f26",
  "rudacure-en-v2.0.mp4": "769e7aeeda191622dc1681989ce58932c92ab418dce0b16bada24ee173c5d713"
};
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const dir = 'public/videos/brand';
await mkdir(dir, { recursive: true });
for (const [name, expected] of Object.entries(files)) {
  const path = dir + '/' + name;
  const local = await readFile(path).catch(err => {
    if (err.code !== 'ENOENT') throw err;
  });
  if (local && digest(local) === expected) continue;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(base + '/' + name, { signal: AbortSignal.timeout(90000) });
      if (!response.ok) throw new Error(name + ': HTTP ' + response.status);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (digest(bytes) !== expected) throw new Error(name + ': digest mismatch');
      await writeFile(path + '.part', bytes);
      await rename(path + '.part', path);
      break;
    } catch (error) {
      if (attempt === 3) throw error;
      await delay(attempt * 1500);
    }
  }
}
