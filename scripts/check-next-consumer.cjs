const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, spawn } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'rcl-consumer-'));
const app = path.join(work, 'app');
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const env = { ...process.env, NEXT_TELEMETRY_DISABLED: '1' };
const run = (args, cwd) => execFileSync(npm, args, { cwd, env, stdio: 'inherit' });

async function main() {
  let server;
  try {
    const [pack] = JSON.parse(execFileSync(npm, ['pack', '--ignore-scripts', '--json', '--pack-destination', work], { cwd: root, encoding: 'utf8', env }));
    fs.mkdirSync(app, { recursive: true });
    fs.writeFileSync(path.join(work, 'package.json'), JSON.stringify({ name: 'rcl-next-consumer', private: true, scripts: { build: 'next build' } }));
    fs.writeFileSync(path.join(app, 'layout.jsx'), 'export default function Layout({ children }) { return <html lang="en"><body>{children}</body></html>; }');
    fs.writeFileSync(path.join(app, 'page.jsx'), `
import { HorizontalBarChart, VerticalBarChart, PieChart, RadarChart } from 'react-chart-lite';
const legends = [{ id: 'a', label: 'Sample', color: '#336699' }];
const data = [{ id: 'a', category: 'January', bars: [{ id: 'a', legendId: 'a', value: 10 }] }];
export default function Page() {
  return <main>
    <HorizontalBarChart title="Consumer horizontal" data={data} legends={legends} showTooltip />
    <VerticalBarChart title="Consumer vertical" data={data} legends={legends} />
    <PieChart title="Consumer pie" data={[{ id: 'a', legendId: 'a', value: 10 }]} legends={legends} />
    <RadarChart title="Consumer radar" axes={['A', 'B', 'C']} series={[{ id: 'a', legendId: 'a', values: [2, 4, 6] }]} legends={legends} />
  </main>;
}
`);
    run(['install', '--no-package-lock', '--no-audit', '--no-fund', 'next@16', 'react@19', 'react-dom@19', path.join(work, pack.filename)], work);
    run(['run', 'build'], work);
    const installed = require(path.join(work, 'node_modules/react-chart-lite/package.json'));
    assert.equal(installed.version, require('../package.json').version);
    console.log('Packed version:', installed.version, 'Next.js:', require(path.join(work, 'node_modules/next/package.json')).version);

    server = spawn(process.execPath, [path.join(work, 'node_modules/next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '--port', '4193'], { cwd: work, env, stdio: 'inherit' });
    let html = '';
    for (let attempt = 0; attempt < 40; attempt++) {
      if (server.exitCode !== null) throw new Error('Next.js exited early: ' + server.exitCode);
      try {
        const response = await fetch('http://127.0.0.1:4193/', { signal: AbortSignal.timeout(3000) });
        if (response.ok) { html = await response.text(); break; }
      } catch {}
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    for (const title of ['Consumer horizontal', 'Consumer vertical', 'Consumer pie', 'Consumer radar']) assert.ok(html.includes(title), 'Missing server-rendered chart: ' + title);
    assert.match(html, /<button[^>]+data-tooltip=/);
    assert.match(html, /<svg[^>]+aria-label="Pie chart"/);
    assert.match(html, /<svg[^>]+aria-label="Radar chart"/);
    console.log('Packed library passed Next.js production build and SSR smoke test.');
  } finally {
    if (server && server.exitCode === null) {
      server.kill();
      await new Promise(resolve => { if (server.exitCode !== null) resolve(); else server.once('exit', resolve); });
    }
    fs.rmSync(work, { recursive: true, force: true });
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
