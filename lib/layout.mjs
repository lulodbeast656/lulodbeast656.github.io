// Montagem das páginas do portal. Sem dependências externas.

import { site, afiliados, categorias, portais } from '../config.mjs';

export function esc(texto) {
  return String(texto ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function slugificar(texto) {
  return String(texto)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function caminho(interno) {
  return site.base + interno;
}

export function absoluto(interno) {
  return site.url + site.base + interno;
}

function scriptAdsense() {
  if (!site.adsenseId) return '';
  return `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(site.adsenseId)}" crossorigin="anonymous"></script>`;
}

export function espacoAnuncio(slot) {
  if (!site.adsenseId || !slot) return '';
  return `
<div class="anuncio">
  <ins class="adsbygoogle" style="display:block" data-ad-client="${esc(site.adsenseId)}" data-ad-slot="${esc(slot)}" data-ad-format="auto" data-full-width-responsive="true"></ins>
  <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
</div>`;
}

export function cabecalho() {
  const links = Object.entries(categorias)
    .map(([chave, c]) => `<a href="${caminho('/categoria/' + chave + '/')}">${esc(c.nome)}</a>`)
    .join('');
  return `
<header class="topo">
  <div class="container topo-inner">
    <a class="marca" href="${caminho('/')}">${esc(site.nome)}</a>
    <nav class="menu">${links}<a href="${caminho('/sobre/')}">Sobre</a></nav>
  </div>
</header>`;
}

export function rodape() {
  return `
<footer class="rodape">
  <div class="container">
    <p class="aviso-afiliado">${esc(afiliados.aviso)}</p>
    ${afiliados.avisoAmazon ? `<p class="aviso-afiliado">${esc(afiliados.avisoAmazon)}</p>` : ''}
    <nav class="menu-rodape">
      <a href="${caminho('/sobre/')}">Sobre</a>
      <a href="${caminho('/contato/')}">Contato</a>
      <a href="${caminho('/privacidade/')}">Privacidade</a>
      <a href="${caminho('/termos/')}">Termos de uso</a>
      <a href="${caminho('/aviso-afiliados/')}">Aviso de afiliados</a>
    </nav>
    <p class="direitos">© ${new Date().getFullYear()} ${esc(site.nome)}. Os guias e as calculadoras oferecem informações de referência e não substituem profissional habilitado.</p>
  </div>
</footer>`;
}

export function pagina({ titulo, descricao, canonical, corpo, jsonLd = [] }) {
  const ld = jsonLd
    .filter(Boolean)
    .map((bloco) => `<script type="application/ld+json">${JSON.stringify(bloco)}</script>`)
    .join('\n');
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${esc(canonical)}">
<link rel="icon" href="${caminho('/assets/favicon.svg')}" type="image/svg+xml">
${site.googleVerificacao ? `<meta name="google-site-verification" content="${esc(site.googleVerificacao)}">` : ''}
${site.adsenseId ? `<meta name="google-adsense-account" content="${esc(site.adsenseId)}">` : ''}
<link rel="stylesheet" href="${caminho('/assets/style.css')}">
${scriptAdsense()}
${ld}
</head>
<body>
${cabecalho()}
<main class="container">
${corpo}
</main>
${rodape()}
</body>
</html>
`;
}

function cartaoGuia(g) {
  return `
  <li class="cartao">
    <a href="${caminho('/guia/' + g.slug + '/')}">
      <h3>${esc(g.titulo)}</h3>
      <p>${esc(g.resumo)}</p>
    </a>
  </li>`;
}

export function corpoHome(guias) {
  const cartoesPortais = portais
    .map(
      (p) => `
    <li class="cartao">
      <a href="${esc(p.url)}" rel="noopener">
        <h3>${esc(p.nome)}</h3>
        <p>${esc(p.descricao)}</p>
      </a>
    </li>`
    )
    .join('');

  const secoes = Object.entries(categorias)
    .map(([chave, cat]) => {
      const lista = guias.filter((g) => g.categoria === chave);
      if (!lista.length) return '';
      return `
<section class="bloco">
  <h2>${esc(cat.nome)}</h2>
  <ul class="cartoes">${lista.map(cartaoGuia).join('')}</ul>
</section>`;
    })
    .join('');

  return `
<section class="hero">
  <h1>${esc(site.nome)}</h1>
  <p>${esc(site.slogan)}. Guias escritos para quem vai comprar material, precificar um produto ou montar um computador, com calculadoras para conferir os números.</p>
</section>

<section class="bloco">
  <h2>Calculadoras</h2>
  <ul class="cartoes">${cartoesPortais}</ul>
</section>
${secoes}`;
}

export function corpoCategoria(chave, guias) {
  const cat = categorias[chave];
  return `
<nav class="trilha"><a href="${caminho('/')}">Início</a> › <span>${esc(cat.nome)}</span></nav>
<h1>${esc(cat.nome)}</h1>
<p class="resumo">${esc(cat.descricao)}</p>
<ul class="cartoes">${guias.map(cartaoGuia).join('')}</ul>`;
}

export function corpoGuia(guia) {
  const faq = (guia.faq || [])
    .map((f) => `<details class="faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
    .join('');
  const links = (guia.links || [])
    .map((l) => `<li><a href="${esc(l.url)}" rel="noopener">${esc(l.texto)}</a></li>`)
    .join('');
  return `
<article class="guia">
  <nav class="trilha"><a href="${caminho('/')}">Início</a> › <a href="${caminho('/categoria/' + guia.categoria + '/')}">${esc(categorias[guia.categoria].nome)}</a> › <span>${esc(guia.titulo)}</span></nav>
  <h1>${esc(guia.titulo)}</h1>
  <p class="resumo">${esc(guia.resumo)}</p>
  ${espacoAnuncio(site.adsenseSlotTopo)}
  ${guia.corpo}
  ${espacoAnuncio(site.adsenseSlotFim)}
  ${links ? `<section class="bloco"><h2>Ferramentas relacionadas</h2><ul class="lista-links">${links}</ul></section>` : ''}
  ${faq ? `<section class="bloco"><h2>Perguntas frequentes</h2>${faq}</section>` : ''}
  ${guia.aviso ? `<section class="bloco aviso"><p><strong>Atenção:</strong> ${esc(guia.aviso)}</p></section>` : ''}
  ${guia.fontes && guia.fontes.length ? `<section class="bloco"><p class="fontes">Fontes: ${guia.fontes.map(esc).join('; ')}.</p></section>` : ''}
</article>`;
}

export function jsonLdGuia(guia, canonical) {
  const artigo = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guia.titulo,
    description: guia.resumo,
    inLanguage: 'pt-BR',
    url: canonical
  };
  const faq = guia.faq && guia.faq.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guia.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    : null;
  return [artigo, faq];
}

const LEGAIS = {
  sobre: {
    titulo: 'Sobre o ' + site.nome,
    texto: `
<p>O ${esc(site.nome)} é um portal de guias práticos em português, ligados a três sites de calculadoras: ${portais.map((p) => esc(p.nome)).join(', ')}.</p>
<p>A ideia é simples: antes de comprar material de construção, precificar um produto ou montar um computador, é preciso fazer contas. Os guias explicam o raciocínio e as calculadoras conferem os números.</p>
<p>Todo o conteúdo é original e escrito pela equipe do portal. As calculadoras funcionam no próprio navegador, sem cadastro.</p>`
  },
  contato: {
    titulo: 'Contato',
    texto: `
<p>Dúvidas, correções ou sugestões de novos guias: <strong>${esc(site.email)}</strong>.</p>
<p>Se encontrou um erro em um cálculo ou uma informação desatualizada, informe os valores usados para que possamos reproduzir e corrigir.</p>`
  },
  privacidade: {
    titulo: 'Política de privacidade',
    texto: `
<p>Os guias e as calculadoras deste portal funcionam localmente no seu navegador. Os valores digitados não são enviados a nenhum servidor e não são armazenados.</p>
<p>Este site pode exibir anúncios do Google AdSense. O Google e seus parceiros usam cookies para exibir anúncios com base em visitas anteriores. Você pode desativar a personalização de anúncios nas configurações de anúncios do Google.</p>
<p>As páginas também podem conter links para lojas e programas de afiliados, que possuem suas próprias políticas de privacidade.</p>
<p>Se você entrar em contato por e-mail, os dados informados serão usados apenas para responder à mensagem, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>`
  },
  termos: {
    titulo: 'Termos de uso',
    texto: `
<p>Os guias e as calculadoras deste portal oferecem informações de referência. Eles não substituem projeto técnico, orçamento ou acompanhamento de profissional habilitado.</p>
<p>Taxas de plataformas, preços e normas técnicas mudam com frequência. Confira sempre a fonte oficial antes de tomar uma decisão.</p>
<p>Não nos responsabilizamos por danos decorrentes do uso das informações, incluindo desperdício de material, execução de obra, precificação ou compra de equipamentos.</p>
<p><strong>Direitos autorais:</strong> os textos, as fórmulas e o código deste portal são protegidos por licença proprietária. É proibido copiar, modificar, revender ou reutilizar o conteúdo, no todo ou em parte, sem autorização por escrito do autor.</p>`
  },
  'aviso-afiliados': {
    titulo: 'Aviso de afiliados',
    texto: `
<p>Algumas páginas deste portal contêm links de parceria para lojas e ferramentas. Se você comprar ou contratar por esses links, podemos receber uma comissão, sem nenhum custo adicional para você.</p>
<p>${esc(afiliados.aviso)}</p>
<p>${esc(afiliados.avisoAmazon)}</p>
<p>As comissões não influenciam o conteúdo: os guias e as calculadoras usam dados públicos e independentes de marca. A escolha da loja é sempre do visitante.</p>`
  }
};

export function paginaLegal(chave, canonical) {
  const item = LEGAIS[chave];
  return pagina({
    titulo: item.titulo + ' | ' + site.nome,
    descricao: item.titulo + ' — ' + site.slogan,
    canonical,
    corpo: `<article class="legal"><h1>${esc(item.titulo)}</h1>${item.texto}</article>`
  });
}
