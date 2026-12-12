const fs = require('node:fs');
const path = require('node:path');

const dist = path.resolve(__dirname, '..', 'dist');

function stripMaps(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) stripMaps(target);
    else if (entry.isFile() && entry.name.endsWith('.map')) fs.unlinkSync(target);
  }
}

switch (process.argv[2]) {
  case 'clean':
    fs.rmSync(dist, { recursive: true, force: true });
    break;
  case 'stripmaps':
    stripMaps(dist);
    break;
  default:
    throw new Error('Expected clean or stripmaps');
}
