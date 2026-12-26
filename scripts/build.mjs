import { copyFileSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const output = join(root, 'dist');
// Lista explícita para manter documentos, ferramentas e cópias locais fora do site.
const files = [
  'index.html', '_headers',
  'assets/css/site.css', 'assets/css/interacoes.css', 'assets/css/discovery.css',
  'assets/js/whatsapp.js', 'assets/js/contato.js', 'assets/js/discovery.js',
  'assets/js/fluxos.js', 'assets/js/forma.js', 'assets/js/digitacao.js',
  'assets/img/marca.svg', 'assets/img/site-visual.svg', 'assets/img/app-visual.svg',
  'assets/img/eco-visual.svg', 'assets/fontes/manrope.woff2', 'assets/fontes/inter.woff2',
  'assets/fontes/LICENSE-inter.txt', 'assets/fontes/LICENSE-manrope.txt',
];

const html = readFileSync(join(root, 'index.html'), 'utf8');
assert.ok(html.includes('rel="canonical" href="https://tryonflow.com/"'));
for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (url.startsWith('#')) {
    assert.ok(html.includes('id="' + url.slice(1) + '"'), 'Âncora sem destino');
  } else if (url.startsWith('https://')) {
    assert.match(url, /^https:\/\/(?:tryonflow\.com\/|github\.com\/TryonFlow|wa\.me\/\d+)$/);
  } else {
    assert.ok(files.includes(url), 'Recurso sem autorização de publicação');
  }
}
for (const file of files) {
  const input = join(root, file);
  assert.ok(lstatSync(input).isFile() && realpathSync(input) === input, 'Arquivo público inválido');
  if (file.endsWith('.js')) execFileSync(process.execPath, ['--check', input]);
  if (file.endsWith('.css')) {
    for (const [, url] of readFileSync(input, 'utf8').matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
      assert.ok(files.some(f => join(root, f) === resolve(dirname(input), url)), 'Recurso CSS ausente');
    }
  }
}

// Recusa saídas inesperadas sem apagar arquivos locais.
function checkOutput(dir, prefix = '') {
  assert.equal(realpathSync(dir), dir);
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory() && files.some(f => f.startsWith(name + '/'))) {
      checkOutput(join(dir, entry.name), name + '/');
    } else {
      assert.ok(entry.isFile() && files.includes(name) && lstatSync(join(dir, entry.name)).nlink === 1,
        'Conteúdo inesperado em dist. Revise a pasta antes de publicar.');
    }
  }
}
if (existsSync(output)) checkOutput(output);
for (const name of files) {
  const target = join(output, name);
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(join(root, name), target);
}
console.log(files.length + ' arquivos preparados em dist, incluindo as regras HTTP.');
