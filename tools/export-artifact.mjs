// Copies an Astro dist/ folder and rewrites root-absolute paths to relative ones,
// so the site works when served from an unknown sub-path (a Claude artifact).
import { promises as fs } from 'node:fs';
import path from 'node:path';

const [, , srcDir, outDir] = process.argv;

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

function rel(url, prefix) {
  // url starts with "/"
  let [pathPart, hash = ''] = url.split('#');
  if (hash) hash = '#' + hash;
  let p = pathPart.replace(/^\//, '').replace(/^_astro\//, 'assets/');
  if (p === '' || p.endsWith('/')) p += 'index.html';
  return prefix + p + hash;
}

await fs.rm(outDir, { recursive: true, force: true });
const files = await walk(srcDir);
for (const file of files) {
  const relPath = path.relative(srcDir, file).split(path.sep).join('/');
  if (relPath === '404.html') continue;
  const dest = path.join(outDir, relPath.replace(/^_astro\//, 'assets/'));
  await fs.mkdir(path.dirname(dest), { recursive: true });
  if (relPath.endsWith('.html')) {
    const depth = relPath.split('/').length - 1;
    const prefix = '../'.repeat(depth);
    let html = await fs.readFile(file, 'utf8');
    html = html.replace(/(href|src)="(\/[^"]*)"/g, (_, a, u) => `${a}="${rel(u, prefix)}"`);
    html = html.replace(/srcset="([^"]*)"/g, (_, s) =>
      `srcset="${s.split(',').map((part) => part.trim().replace(/^\/\S+/, (u) => rel(u, prefix))).join(', ')}"`);
    await fs.writeFile(dest, html);
  } else if (relPath.endsWith('.css')) {
    let css = await fs.readFile(file, 'utf8');
    css = css.replace(/url\(\/_astro\//g, 'url(');
    await fs.writeFile(dest, css);
  } else if (relPath.endsWith('.js')) {
    let js = await fs.readFile(file, 'utf8');
    js = js.replace(/"\/_astro\//g, '"./');
    await fs.writeFile(dest, js);
  } else {
    await fs.copyFile(file, dest);
  }
}
const all = (await walk(outDir)).map((f) => path.relative(outDir, f).split(path.sep).join('/')).filter((f) => f !== 'index.html');
await fs.writeFile(path.join(outDir, '..', 'artifact-files.json'), JSON.stringify(all, null, 0));
console.log(all.length + ' files');
