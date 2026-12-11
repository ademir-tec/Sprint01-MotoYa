const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const root = path.resolve(process.argv[2] || 'website/dist');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const failures = [];
const resources = [...html.matchAll(/(?:src|href|poster)="([^"]+)"/g)]
  .map(match => match[1]).filter(value => !/^(https?:|data:|#)/.test(value));
for (const value of resources) {
  const relative = value.replace(/^\.\//, '').split(/[?#]/)[0];
  const target = path.resolve(root, relative);
  if (value.startsWith('/') || !target.startsWith(root + path.sep) || !fs.existsSync(target)) {
    failures.push('Recurso local no portable o inexistente: ' + value);
  }
}
const assets = fs.readdirSync(path.join(root, 'assets'));
const bundles = assets.filter(name => /\.(js|css)$/.test(name)).map(name => {
  const data = fs.readFileSync(path.join(root, 'assets', name));
  return { file: name, bytes: data.length, gzipBytes: zlib.gzipSync(data).length };
});
const gzipBytes = bundles.reduce((sum, entry) => sum + entry.gzipBytes, 0);
// A reproducible transfer budget, not a claim about device frame rates.
if (gzipBytes > 200 * 1024) failures.push('JS + CSS supera el presupuesto gzip de 200 KiB');
console.log(JSON.stringify({ resources: resources.length, bundles, gzipBytes, failures }, null, 2));
process.exitCode = failures.length ? 1 : 0;
