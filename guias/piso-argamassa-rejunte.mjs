export default {
  slug: 'piso-argamassa-e-rejunte',
  titulo: 'Como calcular a quantidade de piso, argamassa e rejunte',
  resumo:
    'A conta que evita a sobra cara e a falta no meio do assentamento: área, tamanho da peça, perda por paginação e consumo de argamassa e rejunte.',
  categoria: 'obra',
  corpo: `
<p>Comprar piso é uma das compras mais caras de uma reforma, e também uma das que mais geram sobra. A conta correta leva em conta quatro coisas: a área do ambiente, o tamanho da peça, a perda do assentamento e o consumo de argamassa e rejunte.</p>

<h2>1. Área do ambiente</h2>
<p>Meça largura e comprimento e multiplique. Um ambiente de 4 por 5 metros tem 20 m². Em ambientes com recortes, meça por partes e some.</p>

<h2>2. Tamanho da peça e quantidade por m²</h2>
<p>Uma peça de 60 por 60 cm ocupa 0,36 m², então são necessárias cerca de 2,8 peças por metro quadrado. Peças menores exigem mais unidades e mais recortes, o que aumenta a perda.</p>

<h2>3. Perda por paginação</h2>
<p>Assentamento reto em ambiente retangular pede cerca de 10% de perda. Paginação diagonal, ambientes com muitos recortes ou peças alongadas em régua pedem de 15% a 20%. A perda não é desperdício: é o material cortado que não tem como ser reaproveitado.</p>

<h2>4. Argamassa e rejunte</h2>
<p>O consumo de argamassa para assentamento de piso fica entre 3 e 5 kg por m², e depende do verso da peça e da regularidade do contrapiso. Peças maiores com verso mais alto consomem mais.</p>
<p>O rejunte varia com a largura da junta: entre 0,2 e 0,5 kg por m². Juntas de 2 mm consomem bem menos do que juntas de 5 mm.</p>

<h2>Exemplo completo</h2>
<p>Ambiente de 20 m², peça de 60 × 60 cm, perda de 10%, argamassa de 4 kg/m² e rejunte de 0,35 kg/m²:</p>
<ul>
  <li>Área com perda: 20 × 1,10 = 22 m²</li>
  <li>Peças: 22 ÷ 0,36 = 62 peças</li>
  <li>Caixas com 3 peças: 21 caixas</li>
  <li>Argamassa: 22 × 4 = 88 kg, ou 5 sacos de 20 kg</li>
  <li>Rejunte: 22 × 0,35 = 7,7 kg</li>
</ul>

<h2>Rodapé</h2>
<p>O rodapé normalmente é cortado da própria peça. Se o ambiente tem 18 metros de perímetro, você precisa de material equivalente a 18 metros lineares, com a mesma margem de perda. Some essa quantidade ao total de peças, não ao de argamassa.</p>

<h2>Erros comuns</h2>
<ul>
  <li><strong>Comprar sem margem.</strong> Uma caixa a menos no fim do assentamento pode atrasar a obra por semanas.</li>
  <li><strong>Misturar lotes.</strong> Peças de lotes diferentes podem ter diferença de tonalidade. Compre tudo de uma vez e guarde uma caixa para reparos.</li>
  <li><strong>Esquecer o contrapiso.</strong> Se o piso anterior está irregular, o consumo de argamassa sobe bastante.</li>
  <li><strong>Usar a argamassa errada.</strong> Argamassa de assentamento de piso é diferente da de revestimento de parede e da de reboco.</li>
</ul>

<h2>O que confirmar antes de comprar</h2>
<p>Confira na ficha técnica do produto o consumo por m² indicado pelo fabricante, o número de peças por caixa e a largura de junta recomendada. Esses três dados mudam a conta e estão na embalagem.</p>
`,
  links: [
    { texto: 'Calculadora de piso por m²', url: 'https://lulodbeast656.github.io/calculo_obra/piso/' },
    { texto: 'Calculadora de argamassa', url: 'https://lulodbeast656.github.io/calculo_obra/argamassa/' },
    { texto: 'Calculadora de blocos', url: 'https://lulodbeast656.github.io/calculo_obra/blocos/' }
  ],
  faq: [
    {
      q: 'Qual perda devo usar?',
      a: '10% para assentamento reto em ambiente retangular. De 15% a 20% quando houver paginação diagonal, muitos recortes ou peça de formato alongado.'
    },
    {
      q: 'Comprar da mesma lote importa?',
      a: 'Sim. Peças de lotes diferentes podem ter diferença de tonalidade. Compre tudo de uma vez e guarde uma caixa sobrando para reparos.'
    },
    {
      q: 'O rodapé entra na conta da argamassa?',
      a: 'Não. A argamassa é calculada só sobre a área de piso. O rodapé é contado em peças, porque é cortado da própria peça.'
    },
    {
      q: 'Quanto de argamassa por m²?',
      a: 'Entre 3 e 5 kg por m² para piso interno, dependendo do verso da peça e da regularidade do contrapiso.'
    }
  ],
  aviso:
    'Os consumos de argamassa e rejunte são médias. O valor correto depende da peça, da junta e do fabricante: confira a ficha técnica.',
  fontes: ['Fichas técnicas de fabricantes de revestimento e argamassa', 'Prática de assentamento residencial']
};
