export default {
  slug: 'pecas-compativeis-pc',
  titulo: 'Como escolher peças compatíveis para montar um PC',
  resumo:
    'As sete verificações que evitam a compra errada: socket, tipo de memória, formato da placa-mãe, comprimento da placa de vídeo, altura do cooler, suporte do cooler e potência da fonte.',
  categoria: 'hardware',
  corpo: `
<p>Montar um PC é uma compra de várias peças que precisam funcionar juntas. A maioria dos erros não é de desempenho: é de compatibilidade. E o erro mais caro costuma ser comprar um processador e uma placa-mãe de sockets diferentes, o que só se descobre na hora de montar.</p>

<h2>1. Socket do processador e da placa-mãe</h2>
<p>Socket é o encaixe físico do processador. Um Ryzen 5 5600 usa socket AM4; um Ryzen 5 7600 usa AM5. Uma placa-mãe B550 é AM4; uma B650 é AM5. Não existe adaptador: se o socket não bate, a peça não encaixa.</p>

<h2>2. Tipo de memória</h2>
<p>Memória DDR4 e DDR5 não são intercambiáveis. A placa-mãe aceita um tipo ou o outro, e o processador também precisa suportar o mesmo tipo. Um processador AM5 trabalha com DDR5; um AM4, com DDR4. Comprar DDR4 para uma placa DDR5 é um erro frequente.</p>

<h2>3. Formato da placa-mãe e do gabinete</h2>
<p>Placas-mãe existem em ATX, Micro-ATX e Mini-ITX, do maior para o menor. O gabinete informa quais formatos aceita. Um gabinete Mini-ITX não comporta uma placa ATX, e um gabinete ATX costuma aceitar todos os formatos menores.</p>

<h2>4. Comprimento da placa de vídeo</h2>
<p>Placas de vídeo modernas variam de 200 a mais de 350 mm de comprimento. O gabinete informa o comprimento máximo suportado. Uma placa de 320 mm não cabe em um gabinete com limite de 300 mm, e não existe solução a não ser trocar uma das duas peças.</p>

<h2>5. Altura do cooler</h2>
<p>Coolers de torre são altos, e gabinetes compactos têm limite de altura. Um cooler de 160 mm não cabe em um gabinete com limite de 155 mm. Verifique também se o cooler suporta o socket do processador.</p>

<h2>6. Suporte do cooler ao processador</h2>
<p>Coolers são vendidos com suportes para vários sockets. Confirme que o seu socket está na lista. Além disso, um cooler pequeno pode não dar conta do calor de um processador de alto consumo, o que causa redução de desempenho por aquecimento.</p>

<h2>7. Potência da fonte</h2>
<p>Some o consumo das peças e aplique uma margem de cerca de 30%. Uma fonte no limite trabalha no limite e pode desligar em picos de carga da placa de vídeo. Dimensionar a fonte é um cálculo, não uma escolha por preço.</p>

<h2>O que a verificação não cobre</h2>
<ul>
  <li><strong>Atualização de BIOS.</strong> Algumas placas-mãe precisam de atualização para reconhecer processadores mais novos. Verifique no site do fabricante.</li>
  <li><strong>Número de slots e conectores.</strong> Quantidade de slots de memória e conectores de alimentação da placa de vídeo.</li>
  <li><strong>Refrigeração líquida.</strong> Radiadores ocupam espaço de forma diferente dos coolers a ar.</li>
</ul>

<h2>Use um verificador antes de comprar</h2>
<p>Em vez de conferir cada item na mão, use uma ferramenta que recebe as peças e aponta os problemas. É mais rápido e evita esquecimentos, principalmente quando a montagem tem muitas peças.</p>
`,
  links: [
    { texto: 'Verificador de compatibilidade de peças', url: 'https://lulodbeast656.github.io/monta-pc-brasil/compatibilidade/' },
    { texto: 'Montagens prontas por faixa de preço', url: 'https://lulodbeast656.github.io/monta-pc-brasil/montagens/' },
    { texto: 'Calculadora de fonte', url: 'https://lulodbeast656.github.io/monta-pc-brasil/fonte/' }
  ],
  faq: [
    {
      q: 'DDR4 e DDR5 servem na mesma placa-mãe?',
      a: 'Não. A placa-mãe aceita um tipo ou o outro. Não existe adaptador.'
    },
    {
      q: 'Processador AMD funciona em placa-mãe Intel?',
      a: 'Não. O socket é diferente e o encaixe não é compatível.'
    },
    {
      q: 'Gabinete ATX aceita placa Micro-ATX?',
      a: 'Sim. Gabinetes maiores costumam aceitar os formatos menores, mas o inverso não é verdade.'
    },
    {
      q: 'Como saber se a placa de vídeo cabe no gabinete?',
      a: 'Compare o comprimento da placa com o comprimento máximo informado pelo gabinete. Ambos aparecem nas especificações.'
    }
  ],
  aviso:
    'As especificações deste guia são de referência. Confira sempre no site do fabricante antes de comprar, principalmente comprimento de placa de vídeo e altura de cooler.',
  fontes: ['Especificações técnicas de fabricantes de hardware', 'Prática de montagem de computadores']
};
