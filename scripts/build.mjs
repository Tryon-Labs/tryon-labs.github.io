import { copyFileSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { gerarBlog } from './blog.mjs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const output = join(root, 'dist');
// Lista explícita para manter documentos, ferramentas e cópias locais fora do site.
const files = [
  'index.html', '_headers', 'robots.txt', 'assets/css/blog.css', 'assets/js/calculo.js',
  'assets/css/site.css', 'assets/css/interacoes.css', 'assets/css/discovery.css',
  'assets/js/whatsapp.js', 'assets/js/contato.js', 'assets/js/discovery.js',
  'assets/js/fluxos.js', 'assets/js/forma.js', 'assets/js/digitacao.js',
  'assets/img/marca.svg', 'assets/img/site-visual.svg', 'assets/img/app-visual.svg',
  'assets/img/eco-visual.svg', 'assets/fontes/manrope.woff2', 'assets/fontes/inter.woff2',
  'assets/fontes/LICENSE-inter.txt', 'assets/fontes/LICENSE-manrope.txt',
];

const html = readFileSync(join(root, 'index.html'), 'utf8');
const blog = gerarBlog(root, html);
const publicos = new Set([...files, ...blog.keys()]);
const origem = 'https://tryonflow.com';
const fontes = new Set(['www.nist.gov', 'www.gov.br', 'miro.com', 'www.drawio.com',
  'www.cyber.gov.au', 'genai.owasp.org', 'admin.pc.rs.gov.br', 'docs.github.com',
  'www.bizagi.com', 'docs.aws.amazon.com', 'sre.google', 'learn.microsoft.com']);
const paginas = new Map([['index.html', html], ...[...blog].filter(([f]) => f.endsWith('.html'))]);
for (const [arquivo, texto] of paginas) {
  const endereco = origem + '/' + arquivo.slice(0, -'index.html'.length);
  assert.ok(texto.includes('rel="canonical" href="' + endereco + '"'), arquivo);
  assert.equal([...texto.matchAll(/<h1\b/g)].length, 1, arquivo);
  for (const [, tipo, link] of texto.matchAll(/\b(src|href)="([^"]+)"/g)) {
    const url = new URL(link, endereco);
    if (url.origin !== origem) {
      assert.ok(tipo === 'href' && url.protocol === 'https:' && !url.username && !url.password &&
        (fontes.has(url.host) || /^https:\/\/(?:github\.com\/TryonFlow|wa\.me\/\d+)$/.test(link)),
        'Destino externo inesperado em ' + arquivo);
      continue;
    }
    const destino = url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
    assert.ok(publicos.has(destino) && destino !== '_headers', 'Recurso ausente em ' + arquivo + ' · ' + destino);
    if (url.hash) assert.ok(paginas.get(destino)?.includes('id="' + url.hash.slice(1) + '"'), 'Âncora sem destino em ' + arquivo);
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
    if (entry.isDirectory() && [...publicos].some(f => f.startsWith(name + '/'))) {
      checkOutput(join(dir, entry.name), name + '/');
    } else {
      assert.ok(entry.isFile() && publicos.has(name) && lstatSync(join(dir, entry.name)).nlink === 1,
        'Conteúdo inesperado em dist. Revise a pasta antes de publicar.');
    }
  }
}
if (existsSync(output)) checkOutput(output);
for (const name of publicos) {
  const target = join(output, name);
  mkdirSync(dirname(target), { recursive: true });
  if (blog.has(name)) writeFileSync(target, blog.get(name));
  else copyFileSync(join(root, name), target);
}
console.log(publicos.size + ' arquivos preparados em dist, incluindo as regras HTTP.');
