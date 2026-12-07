export default {
  slug: 'taxas-mercado-livre-e-shopee',
  titulo: 'Taxas do Mercado Livre e da Shopee: quanto sobra de cada venda',
  resumo:
    'As tabelas de comissão vigentes, o que mudou em 2026 e como comparar os dois canais com o mesmo produto antes de anunciar.',
  categoria: 'vendas',
  corpo: `
<p>As duas maiores plataformas de venda do Brasil cobram de formas diferentes. A Shopee trabalha com faixa de preço: o percentual e a taxa fixa mudam conforme o valor do item. O Mercado Livre trabalha com categoria e tipo de anúncio, e o custo de envio depende do peso e da logística escolhida.</p>

<h2>Shopee: tabela por faixa de preço</h2>
<p>Desde 1º de outubro de 2026, a tabela para vendedores CNPJ é:</p>
<ul>
  <li>Até R$ 79,99: 20% de comissão mais R$ 4,50 por item</li>
  <li>De R$ 80,00 a R$ 99,99: 14% mais R$ 16,00 por item</li>
  <li>De R$ 100,00 a R$ 199,99: 14% mais R$ 20,00 por item</li>
  <li>A partir de R$ 200,00: 14% mais R$ 26,00 por item</li>
  <li>Abaixo de R$ 9,00: 20% e a taxa fixa é metade do preço do item</li>
</ul>
<p>A comissão já inclui a taxa de transação e o programa de frete grátis, que é obrigatório desde março de 2026. Vendedor CPF com mais de 450 pedidos em 90 dias paga R$ 3,00 a mais por item.</p>

<h2>A virada dos R$ 80</h2>
<p>Olhe o que acontece na passagem de faixa. Um item de R$ 79,99 paga 20% mais R$ 4,50, ou seja, R$ 20,50 de taxas, e deixa R$ 59,49. Um item de R$ 80,00 paga 14% mais R$ 16,00, ou seja, R$ 27,20, e deixa R$ 52,80. Subir R$ 0,01 reduz o valor recebido em R$ 6,69.</p>
<p>Por isso, ao ajustar preços, compare sempre as duas opções em vez de assumir que um preço maior significa mais lucro.</p>

<h2>Mercado Livre: categoria e tipo de anúncio</h2>
<p>A tarifa de venda depende da categoria e do tipo de anúncio. No Clássico, a faixa fica entre 10% e 14%. No Premium, entre 15% e 19%, com parcelamento sem juros para o comprador. Na prática, o Premium custa cerca de 5 pontos percentuais a mais.</p>
<p>O custo fixo por unidade existe apenas abaixo de R$ 79, e desde 2 de março de 2026 só é cobrado no Flex e na logística própria. Full, Coleta e Agência pagam o custo de envio da tabela oficial, por peso e faixa de preço, em toda venda.</p>
<p>Acima de R$ 79, o frete grátis é obrigatório e parte dele sai do vendedor.</p>

<h2>Comparando os dois canais</h2>
<p>Para comparar, use o mesmo produto e o mesmo preço nos dois canais e some todas as cobranças. Tome um item de R$ 89,90 com custo de R$ 40:</p>
<ul>
  <li><strong>Shopee:</strong> 14% de comissão (R$ 12,59) mais R$ 16,00 de taxa fixa = R$ 28,59 de taxas</li>
  <li><strong>Mercado Livre Clássico a 12%:</strong> R$ 10,79 de comissão mais o custo de envio da tabela, que varia por peso</li>
  <li><strong>Mercado Livre Premium a 17%:</strong> R$ 15,28 de comissão mais o custo de envio</li>
</ul>
<p>Sem saber o custo de envio do Mercado Livre para o seu pacote, a comparação fica incompleta. É por isso que a calculadora de custos do Mercado Livre pede o valor do frete como entrada: ele é específico do seu anúncio.</p>

<h2>O que mais pesa na decisão</h2>
<ul>
  <li><strong>Reputação.</strong> No Mercado Livre, a reputação do vendedor altera a tabela de frete.</li>
  <li><strong>Peso e dimensões.</strong> Caixas grandes para produtos leves aumentam o custo de envio.</li>
  <li><strong>Taxa fixa em produto barato.</strong> Em itens de R$ 20, a taxa fixa da Shopee representa mais de 20% do preço.</li>
  <li><strong>Campanhas.</strong> Taxas e condições podem mudar em datas promocionais.</li>
</ul>
`,
  links: [
    { texto: 'Calculadora de custos da Shopee', url: 'https://lulodbeast656.github.io/lucro-por-venda/custos-shopee/' },
    { texto: 'Calculadora de custos do Mercado Livre', url: 'https://lulodbeast656.github.io/lucro-por-venda/custos-mercado-livre/' },
    { texto: 'Calculadora de preço de venda', url: 'https://lulodbeast656.github.io/lucro-por-venda/preco-de-venda/' }
  ],
  faq: [
    {
      q: 'A comissão da Shopee varia por categoria?',
      a: 'Não. Desde março de 2026 o que define a comissão é a faixa de preço do item.'
    },
    {
      q: 'O frete grátis da Shopee é cobrado à parte?',
      a: 'Não. Ele é obrigatório desde março de 2026 e já está dentro da comissão.'
    },
    {
      q: 'Qual a diferença entre Clássico e Premium no Mercado Livre?',
      a: 'O Premium custa cerca de 5 pontos percentuais a mais e oferece parcelamento sem juros ao comprador, com mais exposição.'
    },
    {
      q: 'Como descubro a comissão da minha categoria no Mercado Livre?',
      a: 'Ela aparece na tela de criação do anúncio e no simulador de custos da Central de Vendedores.'
    }
  ],
  aviso:
    'Tabelas conferidas em 06/12/2026 em fontes oficiais e secundárias. As plataformas mudam valores com frequência: confirme no painel da sua loja antes de precificar.',
  fontes: [
    'Shopee, Centro de Educação do Vendedor, política de comissão, atualizada em 01/10/2026',
    'Mercado Livre, ajuda "Quanto custa vender um produto?" e documentação "Custos por vender"'
  ]
};
