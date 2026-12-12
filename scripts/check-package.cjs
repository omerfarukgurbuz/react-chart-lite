const assert = require('node:assert/strict');
const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const manifest = require('../package.json');
const [pack] = JSON.parse(execSync('npm pack --dry-run --json --ignore-scripts', {
  cwd: root, encoding: 'utf8',
}));
const files = new Set(pack.files.map(file => file.path));
for (const entry of [manifest.types, manifest.exports['.'].import, 'LICENSE', 'README.md', 'package.json']) {
  const relative = entry.replace(/^\.\//, '');
  assert(files.has(relative), 'Missing package file: ' + relative);
}
assert([...files].some(file => file.endsWith('.module.css')), 'CSS modules missing');
for (const file of files) {
  assert(!file.endsWith('.map'), 'Unexpected source map: ' + file);
  assert(!/^(src|tests|examples|scripts|\.github)\//.test(file), 'Unexpected development file: ' + file);
  assert(fs.existsSync(path.join(root, file)), 'Missing on disk: ' + file);
}
console.log('Package verified: ' + files.size + ' files; ' + pack.size + ' bytes compressed.');
