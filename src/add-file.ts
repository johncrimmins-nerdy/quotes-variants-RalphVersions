import fs from 'fs';
import path from 'path';

const packagesRoot = path.join(__dirname, '..', 'packages');

export default function addFile(filePath, content) {
  process.stdout.write(`packages/${filePath}\n`);
  fs.writeFileSync(path.join(packagesRoot, filePath), content);
}
