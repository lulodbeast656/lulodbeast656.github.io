// Configuração central do portal. Troque aqui antes de publicar.

export const site = {
  nome: 'Calcula Brasil',
  slogan: 'Guias e calculadoras para decidir antes de comprar',
  url: process.env.SITE_URL || 'https://lulodbeast656.github.io',
  base: process.env.SITE_BASE || '',
  email: 'contato@calculabrasil.com.br',
  googleVerificacao: process.env.GOOGLE_VERIFICACAO || '',
  // ID de editor do Google AdSense (formato ca-pub-0000000000000000).
  adsenseId: process.env.ADSENSE_ID || '',
  // Espaços de anúncio. Só renderizam quando adsenseId e o espaço estiverem definidos.
  adsenseSlotTopo: process.env.ADSENSE_SLOT_TOPO || '',
  adsenseSlotFim: process.env.ADSENSE_SLOT_FIM || ''
};

export const afiliados = {
  aviso:
    'Esta página contém links de parceria. Se você comprar por eles, podemos receber uma comissão, sem custo extra para você.',
  avisoAmazon: 'Como associado da Amazon, ganho comissões de compras qualificadas.'
};

// Os três sites do conjunto, com as ferramentas que os guias linkam.
export const portais = [
  {
    nome: 'Calcula Obra',
    url: 'https://lulodbeast656.github.io/calculo_obra/',
    descricao: 'Calculadoras de construção e reforma, e o custo do metro quadrado por estado com dados do IBGE.'
  },
  {
    nome: 'Lucro por Venda',
    url: 'https://lulodbeast656.github.io/lucro-por-venda/',
    descricao: 'Calculadoras de precificação e de custos para quem vende no Mercado Livre e na Shopee.'
  },
  {
    nome: 'Monta PC Brasil',
    url: 'https://lulodbeast656.github.io/monta-pc-brasil/',
    descricao: 'Verificador de compatibilidade de peças, montagens prontas e comparativos de hardware.'
  }
];

export const categorias = {
  obra: { nome: 'Obra e reforma', descricao: 'Como calcular materiais e entender o custo de construir.' },
  vendas: { nome: 'Vendas', descricao: 'Precificação, taxas de marketplace e custos de envio.' },
  hardware: { nome: 'Hardware', descricao: 'Como escolher peças compatíveis e dimensionar a fonte.' }
};
