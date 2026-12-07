// Gerador do portal. Uso: node build.mjs
// Lê os guias em guias/ e escreve tudo em dist/.

import { readdir, mkdir, writeFile, rm, cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { site, categorias } from './config.mjs';
import {
  pagina,
  paginaLegal,
  corpoHome,
  corpoCategoria,
  corpoGuia,
  jsonLdGuia,
  esc,
  absoluto
} from './lib/layout.mjs';

const raiz = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(raiz, 'dist');
const hoje = new Date().toISOString().slice(0, 10);
const paginas = [];

async function carregarGuias() {
  const pasta = path.join(raiz, 'guias');
  const arquivos = (await readdir(pasta)).filter((a) => a.endsWith('.mjs'));
  const lista = [];
  for (const arquivo of arquivos) {
    const mod = await import(pathToFileURL(path.join(pasta, arquivo)).href);
    lista.push(mod.default);
  }
  return lista.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
}

async function escrever(caminhoRelativo, conteudo) {
  const destino = path.join(dist, caminhoRelativo);
  await mkdir(path.dirname(destino), { recursive: true });
  await writeFile(destino, conteudo, 'utf8');
}

function registrar(url, prioridade = '0.7') {
  paginas.push({ url, prioridade });
}

async function main() {
  console.log('Gerando portal em dist/ ...');
  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });

  const guias = await carregarGuias();

  for (const guia of guias) {
    const canonical = absoluto(`/guia/${guia.slug}/`);
    const html = pagina({
      titulo: `${guia.titulo} | ${site.nome}`,
      descricao: guia.resumo,
      canonical,
      corpo: corpoGuia(guia),
      jsonLd: jsonLdGuia(guia, canonical)
    });
    await escrever(path.join('guia', guia.slug, 'index.html'), html);
    registrar(canonical, '0.8');
  }

  const home = pagina({
    titulo: `${site.nome} — ${site.slogan}`,
    descricao: 'Guias práticos e calculadoras para quem vai comprar material de construção, precificar um produto ou montar um computador.',
    canonical: absoluto('/'),
    corpo: corpoHome(guias)
  });
  await escrever('index.html', home);
  registrar(absoluto('/'), '1.0');

  for (const [chave, cat] of Object.entries(categorias)) {
    const lista = guias.filter((g) => g.categoria === chave);
    if (!lista.length) continue;
    const canonical = absoluto(`/categoria/${chave}/`);
    await escrever(
      path.join('categoria', chave, 'index.html'),
      pagina({ titulo: `${cat.nome} | ${site.nome}`, descricao: cat.descricao, canonical, corpo: corpoCategoria(chave, lista) })
    );
    registrar(canonical, '0.7');
  }

  for (const chave of ['sobre', 'contato', 'privacidade', 'termos', 'aviso-afiliados']) {
    const canonical = absoluto(`/${chave}/`);
    await escrever(path.join(chave, 'index.html'), paginaLegal(chave, canonical));
    registrar(canonical, '0.3');
  }

  const itens = paginas
    .map((p) => `  <url>\n    <loc>${esc(p.url)}</loc>\n    <lastmod>${hoje}</lastmod>\n    <priority>${p.prioridade}</priority>\n  </url>`)
    .join('\n');
  await escrever(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${itens}\n</urlset>\n`
  );
  await escrever('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${absoluto('/sitemap.xml')}\n`);

  // ads.txt só existe quando há ID do AdSense configurado.
  if (site.adsenseId) {
    const pub = site.adsenseId.replace(/^ca-/, '');
    await escrever('ads.txt', `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`);
    console.log('ads.txt gerado.');
  }

  await cp(path.join(raiz, 'assets'), path.join(dist, 'assets'), { recursive: true });

  const publico = path.join(raiz, 'public');
  if (existsSync(publico)) await cp(publico, dist, { recursive: true });

  console.log(`Pronto: ${paginas.length} páginas em dist/ (${guias.length} guias)`);
}

main().catch((erro) => {
  console.error('Falha ao gerar o portal:', erro);
  process.exit(1);
});
