import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const assetsDir = path.join(distDir, 'assets');
const swPath = path.join(distDir, 'sw.js');

const builtFiles = fs
  .readdirSync(assetsDir)
  .filter((f) => /\.(js|css|woff2?)$/i.test(f))
  .map((f) => `'./assets/${f}'`);

let sw = fs.readFileSync(swPath, 'utf8');
if (!sw.includes('/*__BUILD_ASSETS__*/')) {
  throw new Error('Missing /*__BUILD_ASSETS__*/ marker in dist/sw.js');
}

const replacement = builtFiles.length > 0 ? ',\n  ' + builtFiles.join(',\n  ') : '';
sw = sw.replace('/*__BUILD_ASSETS__*/', replacement);
fs.writeFileSync(swPath, sw, 'utf8');

console.log(`Injected ${builtFiles.length} built assets into dist/sw.js`);
