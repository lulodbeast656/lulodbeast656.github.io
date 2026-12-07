export default {
  slug: 'dimensionar-fonte-pc',
  titulo: 'Fonte de alimentação: como dimensionar sem errar',
  resumo:
    'Como calcular a potência necessária, por que a margem de 30% importa e o que a certificação 80 Plus realmente significa.',
  categoria: 'hardware',
  corpo: `
<p>A fonte de alimentação é a peça que menos aparece em propagandas e a que mais causa problema quando está errada. Uma fonte subdimensionada desliga o computador em picos de carga, e o sintoma costuma ser confundido com defeito de outra peça.</p>

<h2>Some o consumo das peças</h2>
<p>Cada peça tem um consumo típico informado pelo fabricante. Processador, placa de vídeo, placa-mãe, memória, armazenamento, coolers e ventoinhas entram na conta. A placa de vídeo é quase sempre o maior consumidor, seguida do processador.</p>

<h2>Aplique uma margem de 30%</h2>
<p>Dimensionar a fonte exatamente na soma do consumo é um erro. Fontes trabalham melhor com folga, e as placas de vídeo modernas têm picos de consumo curtos que podem ultrapassar bastante o valor médio. A margem de 30% cobre esses picos e deixa espaço para upgrades.</p>
<p>Exemplo: uma montagem que soma 450 W de consumo pede uma fonte de 600 W ou mais. Em montagens com placa de vídeo forte, 650 W a 750 W costumam ser a escolha mais segura.</p>

<h2>Certificação 80 Plus não é potência</h2>
<p>A certificação 80 Plus indica a eficiência da fonte, ou seja, o quanto da energia da tomada é realmente entregue ao computador. Uma fonte 80 Plus Bronze é menos eficiente que uma 80 Plus Gold, mas isso não diz nada sobre a potência que ela entrega.</p>
<p>Não escolha a fonte pela certificação achando que ela substitui o cálculo de potência.</p>

<h2>O que olhar além da potência</h2>
<ul>
  <li><strong>Conectores.</strong> Placas de vídeo modernas usam conectores específicos de alimentação. Confirme que a fonte tem o conector que a sua placa exige.</li>
  <li><strong>Formato.</strong> Fontes ATX e SFX não são intercambiáveis em gabinetes compactos.</li>
  <li><strong>Cabos.</strong> Fontes modulares facilitam a montagem e melhoram o fluxo de ar.</li>
  <li><strong>Garantia.</strong> Uma fonte é um item de longa duração: a garantia é um bom indicador de qualidade.</li>
</ul>

<h2>Erros comuns</h2>
<ul>
  <li><strong>Escolher pelo preço.</strong> A fonte é responsável por proteger todas as outras peças. Economizar aqui é arriscado.</li>
  <li><strong>Usar a potência do rótulo de uma peça como se fosse consumo.</strong> O valor de uma placa de vídeo é o consumo dela, não a potência da fonte.</li>
  <li><strong>Ignorar o pico.</strong> Uma placa que consome 200 W em média pode ter picos bem maiores.</li>
  <li><strong>Esquecer as ventoinhas e o armazenamento.</strong> Cada uma soma alguns watts.</li>
</ul>

<h2>Dimensione antes de comprar</h2>
<p>Some o consumo das peças que você escolheu, aplique a margem e arredonde para cima para a potência comercial disponível. Uma calculadora de fonte faz isso em segundos e evita a conta de cabeça.</p>
`,
  links: [
    { texto: 'Calculadora de fonte', url: 'https://lulodbeast656.github.io/monta-pc-brasil/fonte/' },
    { texto: 'Verificador de compatibilidade de peças', url: 'https://lulodbeast656.github.io/monta-pc-brasil/compatibilidade/' },
    { texto: 'Onde comprar hardware', url: 'https://lulodbeast656.github.io/monta-pc-brasil/onde-comprar/' }
  ],
  faq: [
    {
      q: 'Fonte de 500 W aguenta uma placa de 300 W?',
      a: 'Depende do consumo total da montagem. Somando processador, placa-mãe, memória, armazenamento e ventoinhas, é provável que falte margem. Dimensione sempre com folga de 30%.'
    },
    {
      q: 'A certificação 80 Plus Gold significa mais potência?',
      a: 'Não. Ela indica maior eficiência energética, não maior potência entregue.'
    },
    {
      q: 'Preciso de fonte modular?',
      a: 'Não é obrigatório. A modular facilita a organização dos cabos e pode melhorar o fluxo de ar dentro do gabinete.'
    },
    {
      q: 'Fonte com mais potência gasta mais?',
      a: 'Não diretamente. A fonte consome conforme a carga pedida pelas peças. O que muda é a eficiência em cargas baixas.'
    }
  ],
  aviso:
    'Os consumos das peças variam por modelo. Confira as especificações do fabricante de cada componente antes de dimensionar a fonte.',
  fontes: ['Especificações técnicas de fabricantes de fontes e placas de vídeo', 'Prática de montagem de computadores']
};
