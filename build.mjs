// Builds index.html from src/: the page template, every css file and every js file, in file-name order.
// Usage:  node build.mjs          -> writes index.html
//         node build.mjs --check  -> fails if index.html is not up to date (used in CI)
// No dependencies. The result is one self-contained page, so Telegram never mixes old and new files.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';

const read = p => readFileSync(new URL(p, import.meta.url), 'utf8');
const list = dir => readdirSync(new URL(dir, import.meta.url)).filter(f => !f.startsWith('.')).sort();

const css = list('src/css/').filter(f => f.endsWith('.css'))
  .map(f => `/* ${f} */\n` + read(`src/css/${f}`)).join('\n');
const js = list('src/js/').filter(f => f.endsWith('.js'))
  .map(f => `// ===== ${f}\n` + read(`src/js/${f}`)).join('\n');

const html = read('src/index.template.html')
  .replace('<!--@CSS-->', () => `<style>\n${css}</style>`)
  .replace('<!--@JS-->', () => js);

const out = new URL('index.html', import.meta.url);
if (process.argv.includes('--check')) {
  const current = existsSync(out) ? readFileSync(out, 'utf8') : '';
  if (current !== html) {
    console.error('index.html is out of date: run `node build.mjs` and commit the result.');
    process.exit(1);
  }
  console.log('index.html is up to date');
} else {
  writeFileSync(out, html);
  console.log(`index.html built: ${css.length} bytes css, ${js.length} bytes js`);
}
