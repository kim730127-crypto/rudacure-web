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
// Official WOFF2 builds, pinned to the upstream revision. See public/fonts/paperlogy/OFL.txt.
await prepare('https://raw.githubusercontent.com/Freesentation/paperlogy/8ef35f53b318c7ca914c52b1b382b9a8bad07a61/woff2', 'public/fonts/paperlogy', {
  "Paperlogy-3Light.woff2": "8928201d46a252048ef31ea9c43f808897bbb469c8e1a84d95726fa7195d4d6d",
  "Paperlogy-4Regular.woff2": "4b2e0fda1132919826d68682f13868f217cc26fafc073c390cfc06ab9073b7ed",
  "Paperlogy-5Medium.woff2": "83f2ba8b73f385f0732ec7326b3a031b6aa326cbd37fa41a2558dbbe121281b3",
  "Paperlogy-6SemiBold.woff2": "416702a9fe2215de762cf47ed5b83fbfef65a0cc99a50ab8f26f74e878a0aa16",
  "Paperlogy-7Bold.woff2": "39daa190bc0ccaa7dfe8bb55716953fc56acdad812da6701a6e31a4a051173af",
  "Paperlogy-8ExtraBold.woff2": "5047db061c39ec5ed5c9d0b71c7aaad4b9547ed15ce48d1cd74090169f132bc0"
});
// CC0 images from the Art Institute of Chicago and Cleveland Museum of Art.
await prepare('https://github.com/kim730127-crypto/rudacure-web/releases/download/museum-art-20261227', 'public/images/art', {
  "monet-charing-cross.webp": "43bf5ad5edc97fe55d83be74d1243e6e3fce9c9b162fc6f1e295ce43175527e6",
  "van-gogh-weeping-woman.webp": "807e3fc37b462ebd7bd7910411f2a30b48632e95c0014726640d5ad6b5bd92fb",
  "hokusai-great-wave.webp": "77fbc9ddd9f892e24cabf013e497988432e6fc4cd1529811f32575c2d8bf8d4c",
  "monet-agapanthus.webp": "3f50a9b81792367a6d8821d8c95e92e148f5da423c33f374e89d028926055e0e"
});
if (process.argv.includes('--fonts-only')) process.exit(0);

await prepare(base, 'public/videos/brand', files);
await prepare('https://github.com/kim730127-crypto/rudacure-web/releases/download/magazines-v1', 'public/magazines/covers', {
  "vol18.jpg": "6c4af28d79e9a1c89211be6a49cfababaae7abbff49caa5e2c89695e814bf0ac"
});

async function prepare(base, dir, files) {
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
}
