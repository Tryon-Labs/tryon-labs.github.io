import { readFileSync, lstatSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { artigos } from '../conteudo/artigos.mjs';
import { capa } from './capas.mjs';

const site = 'https://tryonflow.com';
const url = a => '/blog/' + a.slug + '/';
const esc = texto => texto.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const foto = (a, lazy = false) => `<img class="ilustra" src="/assets/img/blog/${a.imagem}.svg" width="640" height="380" alt=""${lazy ? ' loading="lazy"' : ''}>`;
const meta = a => `<p class="metadados"><b>${esc(a.tema)}</b> · ${a.minutos} min de leitura</p>`;
const seta = '<span aria-hidden="true">→</span>';

function preparar(artigo, root) {
  assert.match(artigo.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.match(artigo.imagem, /^[a-z]+$/);
  const path = join(root, 'conteudo', artigo.slug + '.html');
  assert.ok(lstatSync(path).isFile() && realpathSync(path) === path);
  const corpo = readFileSync(path, 'utf8');
  assert.doesNotMatch(corpo, /<(?:script|style|iframe|object|form|img|embed|link|svg|base|meta)\b|\s(?:on\w+|style|src)\s*=/i);
  const secoes = [...corpo.matchAll(/<h2 id="([\w-]+)">([^<]+)<\/h2>/g)];
  assert.ok(secoes.length && new Set(secoes.map(s => s[1])).size === secoes.length);
  const minutos = Math.ceil(corpo.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length / 200);
  return { ...artigo, corpo, secoes, minutos };
}

function pagina({ topo, caminho, titulo, resumo, corpo, artigo }) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f8f9ff">
  <meta name="referrer" content="no-referrer">
  <title>${esc(titulo)}</title>
  <meta name="description" content="${esc(resumo)}">
  <link rel="canonical" href="${site + caminho}">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="TryonFlow">
  <meta property="og:url" content="${site + caminho}">
  <meta property="og:type" content="${artigo ? 'article' : 'website'}">
  <meta property="og:title" content="${esc(titulo)}">
  <meta property="og:description" content="${esc(resumo)}">
  ${artigo ? `<meta property="article:published_time" content="${artigo.data}">` : ''}
  <link rel="icon" href="/assets/img/marca.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/css/site.css">
  <link rel="stylesheet" href="/assets/css/blog.css">
  ${artigo?.calculadora ? '<script src="/assets/js/calculo.js" defer></script>' : ''}
</head>
<body id="inicio">
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>
  ${topo}
  <main class="wrap" id="conteudo">
    ${corpo}
  </main>
  <footer><div class="wrap">
    <a class="logo" href="/"><img src="/assets/img/marca.svg" alt="" width="40" height="36">TryonFlow</a>
    <a href="/">Início</a>
    <a href="/blog/">Blog</a>
    <a href="/#contato">Contato</a>
    <a href="#inicio">Voltar ao topo ↑</a>
  </div></footer>
</body>
</html>
`;
}

function convite(titulo) {
  return `<aside class="convite">
    <div><p class="tag">Converse com a TryonFlow</p><h2>${esc(titulo)}</h2></div>
    <div><p>Responda a três perguntas sobre a sua rotina no Tryon Discovery ou <a href="/#contato">fale com a equipe</a>.</p>
    <a class="cta" href="/#discovery">Abrir Tryon Discovery ${seta}</a></div>
  </aside>`;
}

function indice([capa, ...lista]) {
  return `<h1 class="tag">Blog da TryonFlow</h1>
  <a class="principal chamada" href="${url(capa)}">
    ${foto(capa)}
    <div>${meta(capa)}<h2>${esc(capa.titulo)}</h2>
      <p class="resumo">${esc(capa.resumo)}</p>
      <span class="leitura">Ler artigo ${seta}</span>
    </div>
  </a>
  <section class="mais">
    <h2>Mais artigos</h2>
    <div class="lista">${lista.map(a => `
      <a class="chamada" href="${url(a)}">
        ${foto(a, true)}
        ${meta(a)}
        <h3>${esc(a.titulo)} ${seta}</h3>
        <p>${esc(a.resumo)}</p>
      </a>`).join('')}
    </div>
  </section>
  ${convite('Qual parte do seu processo merece uma segunda olhada?')}`;
}

function leitura(a, proximo) {
  const data = new Intl.DateTimeFormat('pt-BR', {dateStyle:'long', timeZone:'UTC'}).format(new Date(a.data));
  return `<a href="/blog/" class="voltar">← Todos os artigos</a>
    <article>
      <div class="principal">
        <div>${meta(a)}<h1>${esc(a.titulo)}</h1>
          <p class="autoria">Equipe TryonFlow · <time datetime="${a.data}">${data}</time></p>
        </div>
        ${foto(a)}
      </div>
      <div class="pagina">
        <aside class="sumario" aria-label="Neste artigo">
          <p class="tag">Neste artigo</p>
          ${a.secoes.map(([, id, titulo]) => `<a href="#${id}">${titulo}</a>`).join('\n          ')}
        </aside>
        <div class="texto">
          ${a.corpo}
          ${a.fontes.length ? `<aside class="fontes"><h2>Fontes e leituras</h2>
            ${a.fontes.map(([label, link]) => `<a href="${esc(link)}" rel="noreferrer">${esc(label)} ↗</a>`).join('\n')}
          </aside>` : ''}
        </div>
      </div>
    </article>
    ${convite(a.convite)}
    <a class="seguinte chamada" href="${url(proximo)}">
      ${foto(proximo, true)}
      <div><p class="tag">Próxima leitura</p><h2>${esc(proximo.titulo)} ${seta}</h2></div>
    </a>`;
}

export function gerarBlog(root, home) {
  const lista = artigos.map(a => preparar(a, root));
  const topo = home.match(/<header\b[\s\S]*?<\/header>/)[0]
    .replaceAll('href="#', 'href="/#').replace('src="assets/', 'src="/assets/')
    .replace('href="blog/"', 'href="/blog/" aria-current="page"');
  const saidas = new Map();
  saidas.set('blog/index.html', pagina({
    topo, caminho: '/blog/', titulo: 'Blog da TryonFlow | Processos, tecnologia e IA',
    resumo: 'Guias sobre mapeamento de processos, IA, automação, infraestrutura e sistemas sob medida, com exemplos para testar na sua empresa.',
    corpo: indice(lista),
  }));
  for (const [i, a] of lista.entries()) {
    const arquivo = url(a).slice(1) + 'index.html';
    assert.ok(!saidas.has(arquivo), 'Endereço de artigo repetido');
    saidas.set(arquivo, pagina({
      topo, caminho: url(a), titulo: a.titulo + ' | TryonFlow', resumo: a.resumo,
      corpo: leitura(a, lista[(i + 1) % lista.length]), artigo: a,
    }));
    saidas.set('assets/img/blog/' + a.imagem + '.svg', capa(a.imagem));
  }
  const urls = ['/', '/blog/', ...lista.map(url)];
  saidas.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(path => `  <url><loc>${site + path}</loc></url>`).join('\n')}
</urlset>
`);
  return saidas;
}
