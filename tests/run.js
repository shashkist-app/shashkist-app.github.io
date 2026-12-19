// Runs every *.test.js here against the built index.html (jsdom, no browser needed).
// A test passes when it exits normally and prints "errs []" (no page errors). Usage: npm test
const { execFileSync } = require('node:child_process');
const { readdirSync } = require('node:fs');
const path = require('node:path');

let failed = 0;
for (const f of readdirSync(__dirname).filter(f => f.endsWith('.test.js')).sort()) {
  let out = '';
  try {
    out = execFileSync(process.execPath, [path.join(__dirname, f)], { encoding: 'utf8', timeout: 60_000 });
  } catch (e) {
    out = (e.stdout || '') + (e.stderr || '');
  }
  const ok = out.includes('errs []') && !/errs \[\s*'/.test(out);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${f}`);
  if (!ok) { failed++; console.log(out.split('\n').slice(-8).join('\n')); }
}
if (failed) { console.error(`${failed} test(s) failed`); process.exit(1); }
console.log('all tests passed');
