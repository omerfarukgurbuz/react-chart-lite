const assert = require('node:assert/strict');
const pkg = require('../package.json');

(async () => {
  const ref = process.env.GITHUB_REF || '';
  let previousLatest;
  if (ref.startsWith('refs/tags/')) {
    assert.equal(ref, 'refs/tags/v' + pkg.version, 'Tag and package version differ');
  } else {
    assert.equal(ref, 'refs/heads/main', 'Release requests must be merged to main');
    const request = require('../.github/release-request.json');
    assert.equal(request.version, pkg.version, 'Release request and package version differ');
    previousLatest = request.previousLatest;
    assert.match(previousLatest, /^\d+\.\d+\.\d+$/, 'Expected previous stable version');
    const a = previousLatest.split('.').map(Number);
    const b = pkg.version.split('.').map(Number);
    const difference = b[0] - a[0] || b[1] - a[1] || b[2] - a[2];
    assert(difference > 0, 'Release version must increase');
  }
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/, 'Only stable releases are supported');
  const response = await fetch('https://registry.npmjs.org/' + encodeURIComponent(pkg.name), {
    headers: { Accept: 'application/vnd.npm.install-v1+json' },
    signal: AbortSignal.timeout(30000),
  });
  assert(response.ok, 'Cannot verify npm registry: HTTP ' + response.status);
  const metadata = await response.json();
  assert(!metadata.versions[pkg.version], 'Version already published: ' + pkg.version);
  if (previousLatest) assert.equal(metadata['dist-tags'].latest, previousLatest, 'Registry latest differs from release request');
  console.log('Registry preflight passed; latest: ' + metadata['dist-tags'].latest + '; requested: ' + pkg.version);
})().catch(error => { console.error(error); process.exitCode = 1; });
