// Junta el build de Vite (dist/) en un solo HTML jugable sin servidor.
import { readFileSync, writeFileSync } from 'node:fs';

const html = readFileSync('dist/index.html', 'utf8');
const tag = /<script type="module" crossorigin src="\/(assets\/[^"]+\.js)"><\/script>\n?/;
const found = html.match(tag);
if (!found) throw new Error('No encontré el script del build en dist/index.html');
const js = readFileSync(`dist/${found[1]}`, 'utf8').replaceAll('</script', '<\\/script');
// El script va al final del body, después de los elementos que usa.
const out = html.replace(tag, '').replace('</body>', () => `<script type="module">${js}</script>\n</body>`);
writeFileSync('dist/rescue-express.html', out);
console.log('dist/rescue-express.html listo');
