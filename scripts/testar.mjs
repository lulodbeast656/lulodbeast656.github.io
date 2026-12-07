// Testes do portal. Uso: node scripts/testar.mjs

import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { site, portais } from '../config.mjs';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
let falhas = 0;
let total = 0;

function ok(condicao, mensagem) {
  total++;
  if (!condicao) {
    falhas++;
    console.log('  FALHA ' + mensagem);
  }
}

const arquivos = (await readdir(path.join(raiz, 'guias'))).filter((a) => a.endsWith('.mjs'));
const guias = [];
for (const arquivo of arquivos) {
  const mod = await import(pathToFileURL(path.join(raiz, 'guias', arquivo)).href);
  guias.push(mod.default);
}

const dominios = portais.map((p) => new URL(p.url).host + new URL(p.url).pathname.replace(/\/$/, ''));
const proibidos = ['melhor preço', 'preço mais baixo', 'mais barato', 'garantimos', 'ganhe dinheiro', 'renda garantida', 'o melhor desempenho'];
const slugs = new Set();

for (const g of guias) {
  const nome = g.slug || '(sem slug)';
  ok(g.slug && /^[a-z0-9-]+$/.test(g.slug), `${nome}: slug inválido`);
  ok(!slugs.has(g.slug), `${nome}: slug repetido`);
  slugs.add(g.slug);
  ok(g.titulo && g.titulo.length >= 20, `${nome}: título curto ou ausente`);
  ok(g.resumo && g.resumo.length >= 60, `${nome}: resumo curto ou ausente`);
  ok(g.categoria, `${nome}: categoria ausente`);
  ok(typeof g.corpo === 'string' && g.corpo.length >= 2500, `${nome}: corpo com menos de 2.500 caracteres`);
  ok(Array.isArray(g.faq) && g.faq.length >= 3, `${nome}: menos de 3 perguntas frequentes`);
  ok(Array.isArray(g.links) && g.links.length >= 1, `${nome}: sem link para ferramenta`);
  const temLinkFerramenta = (g.links || []).some((l) => dominios.some((d) => l.url.includes(d)));
  ok(temLinkFerramenta, `${nome}: nenhum link aponta para um dos três sites`);
  const texto = `${g.titulo} ${g.resumo} ${g.corpo} ${(g.faq || []).map((f) => f.q + f.a).join(' ')}`;
  for (const termo of proibidos) ok(!texto.includes(termo), `${nome}: contém promessa "${termo}"`);
  ok(!/R\$\s?\d/.test(texto) || g.categoria === 'obra' || g.categoria === 'vendas', `${nome}: valor em reais fora de contexto`);
}

console.log(`  ok ${guias.length} guias conferidos`);

// Confere o site gerado, se existir.
try {
  const dist = path.join(raiz, 'dist');
  const htmls = [];
  async function listar(pasta) {
    for (const entrada of await readdir(pasta, { withFileTypes: true })) {
      const completo = path.join(pasta, entrada.name);
      if (entrada.isDirectory()) await listar(completo);
      // Arquivos de verificação do Google (copiados de public/) não são páginas do site.
      else if (entrada.name.endsWith('.html') && !/^google[0-9a-f]+\.html$/i.test(entrada.name)) htmls.push(completo);
    }
  }
  await listar(dist);
  ok(htmls.length >= guias.length + 8, `esperado ao menos ${guias.length + 8} páginas, encontrado ${htmls.length}`);

  const existentes = new Set();
  async function listarTudo(pasta) {
    for (const entrada of await readdir(pasta, { withFileTypes: true })) {
      const completo = path.join(pasta, entrada.name);
      if (entrada.isDirectory()) await listarTudo(completo);
      else existentes.add(path.relative(dist, completo).replace(/\\/g, '/'));
    }
  }
  await listarTudo(dist);
  let quebrados = 0;
  for (const arquivo of htmls) {
    const html = await readFile(arquivo, 'utf8');
    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const link = m[1];
      if (!link.startsWith('/') || link.startsWith('//')) continue;
      const limpo = link.split('#')[0].split('?')[0];
      const destino = limpo.endsWith('/') ? limpo.slice(1) + 'index.html' : limpo.slice(1);
      if (!existentes.has(destino)) {
        quebrados++;
        console.log(`  FALHA ${path.relative(dist, arquivo)}: link quebrado ${link}`);
      }
    }
    ok(html.includes('links de parceria'), `${path.relative(dist, arquivo)}: sem aviso de publicidade no rodapé`);
  }
  ok(quebrados === 0, `${quebrados} links internos quebrados`);
  console.log(`  ok ${htmls.length} páginas, ${quebrados} links quebrados`);

  const temAdsTxt = await stat(path.join(dist, 'ads.txt')).then(() => true, () => false);
  ok(temAdsTxt === Boolean(site.adsenseId), `ads.txt ${temAdsTxt ? 'não deveria existir' : 'deveria existir'} com adsenseId="${site.adsenseId}"`);
} catch (erro) {
  console.log('  aviso: dist/ ainda não gerado — rode "npm run build"');
}

console.log(falhas === 0 ? `\nTodos os ${total} testes passaram.` : `\n${falhas} falha(s) em ${total} verificações.`);
process.exit(falhas === 0 ? 0 : 1);
