import fs from 'fs';
import path from 'path';

const packagesRoot = path.join(__dirname, '..', 'packages');

export default function addFolder(...paths) {
  process.stdout.write(`packages/${paths.join('/')}\n`);
  fs.mkdirSync(path.join(packagesRoot, ...paths));
}
