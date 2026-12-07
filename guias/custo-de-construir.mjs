export default {
  slug: 'custo-de-construir-uma-casa',
  titulo: 'Quanto custa construir uma casa: o que entra e o que não entra no custo por m²',
  resumo:
    'Como usar o custo médio do metro quadrado do SINAPI/IBGE para estimar uma obra, e por que o número sozinho engana se você não considerar terreno, projeto e padrão.',
  categoria: 'obra',
  corpo: `
<p>Quem pergunta quanto custa construir uma casa costuma receber um número por metro quadrado e achar que resolveu o orçamento. Na prática, esse número é uma média de referência: serve para ter ordem de grandeza, mas deixa de fora justamente os itens que mais variam de um caso para o outro.</p>

<h2>O que é o custo por m² do SINAPI</h2>
<p>O SINAPI é o Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil, mantido pelo IBGE em parceria com a Caixa. Todo mês ele publica o custo médio do metro quadrado de construção em cada estado, separando o componente de material e o de mão de obra.</p>
<p>Em outubro de 2026, o custo médio nacional era de R$ 2.005,57 por m², sendo R$ 1.132,31 de material e R$ 873,26 de mão de obra. Em São Paulo, o valor era de R$ 2.096,45 por m². Esses números mudam todo mês e são a melhor referência pública disponível.</p>

<h2>O que o número cobre</h2>
<p>O custo do SINAPI se refere a uma construção residencial de padrão de referência, com materiais e mão de obra médios. Ele cobre a estrutura, as paredes, a cobertura, as instalações e os acabamentos desse padrão.</p>

<h2>O que o número não cobre</h2>
<ul>
  <li><strong>Terreno.</strong> É o maior item de vários orçamentos e não tem relação com a metragem.</li>
  <li><strong>Projeto e aprovações.</strong> Arquiteto, engenheiro, taxas de prefeitura e alvará.</li>
  <li><strong>Fundações especiais.</strong> Terreno com solo ruim, lençol freático alto ou inclinação forte multiplica o custo da fundação.</li>
  <li><strong>Movimentação de terra e contenção.</strong> Aterro, corte, muros de arrimo e drenagem.</li>
  <li><strong>Padrão acima da referência.</strong> Porcelanato importado, esquadrias de madeira nobre e automação não estão na média.</li>
  <li><strong>Equipamentos e área externa.</strong> Portão, piscina, paisagismo, energia solar.</li>
  <li><strong>Ligação de água, luz e esgoto.</strong> Varia muito por bairro e por concessionária.</li>
</ul>

<h2>Como usar o número no seu caso</h2>
<p>O caminho mais seguro é usar o custo do seu estado como base e aplicar um fator de padrão. Casas populares costumam ficar abaixo da referência; casas de padrão alto, acima. Um fator de 0,85 para padrão popular e de 1,30 para padrão alto são aproximações razoáveis para uma primeira estimativa, mas precisam ser confirmadas com um orçamento local.</p>

<h2>Exemplo</h2>
<p>Uma casa de 80 m² em São Paulo, padrão médio, usando o valor de outubro de 2026:</p>
<ul>
  <li>Custo do m² no estado: R$ 2.096,45</li>
  <li>Área: 80 m²</li>
  <li>Subtotal: R$ 167.716,00</li>
  <li>Com margem de segurança de 10%: R$ 184.487,60</li>
</ul>
<p>Esse é o custo estimado da construção. Some terreno, projeto, aprovações e ligações para ter o investimento total.</p>

<h2>Por que o custo varia tanto entre estados</h2>
<p>O componente de mão de obra é o que mais explica a diferença. Estados com aquecimento do setor e pouca oferta de mão de obra tendem a ter custo mais alto. O Acre, por exemplo, aparece entre os estados mais caros, enquanto estados do Nordeste costumam ficar abaixo da média nacional.</p>

<h2>Acompanhe a série histórica</h2>
<p>Como o número é mensal, vale olhar a variação dos últimos meses. Uma obra que começa em um período de alta forte de materiais custa mais do que a mesma obra iniciada em um período estável. A série histórica de cada estado está disponível nas páginas de custo por estado.</p>
`,
  links: [
    { texto: 'Calculadora de custo de obra por m²', url: 'https://lulodbeast656.github.io/calculo_obra/custo-obra/' },
    { texto: 'Custo da construção em São Paulo', url: 'https://lulodbeast656.github.io/calculo_obra/custo-de-obra-sp/' },
    { texto: 'Calculadora de concreto', url: 'https://lulodbeast656.github.io/calculo_obra/concreto/' }
  ],
  faq: [
    {
      q: 'O custo do SINAPI é o preço final da obra?',
      a: 'Não. É uma média de referência para construções residenciais. Não inclui terreno, projeto, licenças, fundações especiais, equipamentos e impostos.'
    },
    {
      q: 'Por que o padrão popular custa menos?',
      a: 'Porque usa materiais mais simples e menos acabamentos, o que reduz o custo por m². O fator de 0,85 é uma aproximação: confirme com orçamento local.'
    },
    {
      q: 'De onde vêm os números?',
      a: 'Direto da API do IBGE, tabela 2296 do SIDRA, atualizada todo mês. As páginas de cada estado mostram a série dos últimos meses.'
    },
    {
      q: 'Vale a pena construir em vez de comprar pronto?',
      a: 'Depende do terreno, do prazo e do padrão desejado. Construir dá controle sobre o resultado, mas exige tempo, projeto e acompanhamento técnico.'
    }
  ],
  aviso:
    'Estimativa de referência. O custo real varia com terreno, fundação, projeto, região e época. Peça orçamento a um profissional antes de decidir.',
  fontes: ['IBGE — SINAPI, tabela 2296 do SIDRA, outubro de 2026']
};
