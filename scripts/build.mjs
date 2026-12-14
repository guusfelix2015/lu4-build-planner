import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = file => readFileSync(resolve(root, file), 'utf8');
const catalog = JSON.parse(read('src/catalog.json'));
const iconData = {};
for (const group of Object.values(catalog.classes)) {
  const [width, height, shape] = group.icon;
  group.emblem = 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><path fill="#eac695" d="${shape}"/></svg>`
  );
  delete group.icon;
  for (const talent of group.nodes) {
    const path = resolve(root, 'assets/icons', talent.id + '.png');
    if (existsSync(path)) iconData[talent.id] = 'data:image/png;base64,' + readFileSync(path).toString('base64');
  }
}
const gearFile = resolve(root, 'src/visuals.json');
if (existsSync(gearFile)) {
  const visuals = JSON.parse(read('src/visuals.json'));
  for (const [id, sections] of Object.entries(visuals)) {
    for (const [section, files] of Object.entries(sections)) {
      catalog.classes[id][section] = Object.fromEntries(Object.entries(files).map(([label, file]) => {
        const extension = file.split('.').pop();
        const base64 = readFileSync(resolve(root, 'assets', 'equipment', file)).toString('base64');
        return [label, 'data:image/' + (extension === 'jpg' ? 'jpeg' : extension) + ';base64,' + base64];
      }));
    }
  }
}
const safeJson = data => JSON.stringify(data).replace(/</g,'\\u003c');
const snapshot = `const CATALOG=${safeJson(catalog)};\nconst ICONS=${safeJson(iconData)};\nfor(const group of Object.values(CATALOG.classes)) for(const node of group.nodes) node.icon=ICONS[node.id]||node.icon;`;
const result = read('src/shell.html')
  .replace('/*STYLE*/', () => read('src/style.css'))
  .replace('/*CATALOG*/', () => snapshot)
  .replace('/*BUILDS*/', () => read('src/builds.js'))
  .replace('/*FRIENDS*/', () => read('src/friends.js'))
  .replace('/*APP*/', () => read('src/app.js'));
writeFileSync(resolve(root, 'index.html'), result);
console.log(`index.html gerado · ${Object.keys(iconData).length} ícones locais · ${result.length} caracteres`);
