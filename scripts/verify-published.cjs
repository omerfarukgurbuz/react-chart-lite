const assert = require('node:assert/strict');
const pkg = require('../package.json');
const expected = process.env.EXPECTED_SHASUM || '';
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const base = 'https://registry.npmjs.org/' + encodeURIComponent(pkg.name);
const options = () => ({ headers: { 'Cache-Control': 'no-cache', Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
(async () => {
  const deadline = Date.now() + 12 * 60 * 1000;
  do {
    let metadata, latest;
    try {
      const response = await fetch(base + '/' + pkg.version, options());
      if (response.ok) metadata = await response.json();
      else console.log('Version endpoint returned HTTP ' + response.status);
      if (metadata?.version === pkg.version && metadata?.name === pkg.name) {
        const response = await fetch(base + '/latest', options());
        if (response.ok) latest = await response.json();
      }
    } catch (error) {
      console.log('Registry request failed: ' + error.message);
    }
    if (metadata?.version === pkg.version && metadata?.name === pkg.name) {
      if (expected) assert.equal(metadata.dist?.shasum, expected, 'Published tarball differs from successful publish log');
      if (latest?.version === pkg.version) {
        console.log('Verified registry version and latest: ' + pkg.name + '@' + pkg.version);
        console.log('Published shasum: ' + metadata.dist?.shasum);
        return;
      }
      console.log('Version exists; latest is ' + (latest?.version || 'not visible'));
    }
    if (Date.now() >= deadline) break;
    console.log('Registry still processing; retrying in 15 seconds');
    await delay(15000);
  } while (Date.now() < deadline);
  throw new Error('Registry verification timed out; retry the verify job only, never publish again without checking the registry.');
})().catch(error => { console.error(error); process.exitCode = 1; });
