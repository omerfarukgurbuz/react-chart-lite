const assert = require('node:assert/strict');
const fs = require('node:fs');
const pkg = require('../package.json');
const ref = process.env.GITHUB_REF;
let mode = 'publish', commit = process.env.GITHUB_SHA, shasum = '';
assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
if (ref === 'refs/heads/main') {
  const request = require('../.github/release-request.json');
  assert.equal(request.version, pkg.version);
  mode = request.mode || 'publish';
  assert(['publish', 'verify-only'].includes(mode));
  if (mode === 'verify-only') {
    commit = request.publishedCommit;
    shasum = request.expectedShasum;
    assert.match(shasum, /^[a-f0-9]{40}$/);
  }
} else {
  assert.equal(ref, 'refs/tags/v' + pkg.version);
}
assert.match(commit, /^[a-f0-9]{40}$/);
fs.appendFileSync(process.env.GITHUB_OUTPUT, 'mode=' + mode + '\ncommit=' + commit + '\nshasum=' + shasum + '\n');
console.log('Release mode: ' + mode + '; version: ' + pkg.version);
