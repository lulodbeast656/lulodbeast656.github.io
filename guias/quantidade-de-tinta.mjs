export default {
  slug: 'quantidade-de-tinta',
  titulo: 'Como calcular a quantidade de tinta para uma parede',
  resumo:
    'O passo a passo para não comprar tinta de menos nem de mais: medir a área, descontar aberturas, considerar as demãos e o rendimento real da lata.',
  categoria: 'obra',
  corpo: `
<p>Comprar tinta é uma das compras de obra em que o erro aparece tarde demais. Se faltar, a obra para e ainda corre o risco de o lote seguinte ter tom diferente. Se sobrar, o dinheiro fica parado em latas que raramente serão usadas. A conta é simples, mas tem quatro detalhes que costumam ser ignorados.</p>

<h2>1. Meça a área real da parede</h2>
<p>A área de parede de um cômodo retangular é o perímetro multiplicado pelo pé-direito. O perímetro é a soma dos quatro lados. Em um quarto de 4 por 5 metros, o perímetro é 18 metros; com pé-direito de 2,70 metros, a área de parede é 48,6 m².</p>
<p>Não use a área do piso como se fosse a área de parede. É um erro comum em orçamentos rápidos e costuma subestimar a tinta em mais de 100%.</p>

<h2>2. Desconte portas e janelas</h2>
<p>Uma porta padrão de 0,90 por 2,10 metros ocupa 1,89 m². Uma janela de 1,20 por 1,00 metro ocupa 1,20 m². No exemplo do quarto, uma porta e uma janela tiram 3,09 m², e a área a pintar cai para 45,5 m².</p>
<p>Se as suas aberturas forem maiores, meça e use o valor real. E não esqueça o teto: ele entra como uma área separada, igual à área do piso, e costuma ser pintado com a mesma tinta.</p>

<h2>3. Defina o número de demãos</h2>
<p>Duas demãos é o padrão para parede nova ou para troca de cor forte. Uma demão só funciona como retoque sobre a mesma cor, em parede já pintada e em bom estado. Parede de reboco novo ou que nunca foi pintada pede fundo preparador antes, e o fundo não entra nesta conta: é um produto à parte.</p>

<h2>4. Use o rendimento do rótulo, não o da lata</h2>
<p>O rendimento é informado em metros quadrados por litro, por demão. Tintas comuns ficam entre 8 e 12 m²/L por demão. Com duas demãos, cada litro cobre entre 4 e 6 m² de parede.</p>
<p>Repare que a conta do rótulo já é por demão. Some as demãos antes de dividir: área multiplicada pelo número de demãos, dividida pelo rendimento.</p>

<h2>Exemplo completo</h2>
<p>Quarto de 4 × 5 m, pé-direito de 2,70 m, uma porta, uma janela, duas demãos e tinta com rendimento de 10 m²/L por demão:</p>
<ul>
  <li>Perímetro: 2 × (4 + 5) = 18 m</li>
  <li>Área de parede: 18 × 2,70 = 48,6 m²</li>
  <li>Desconto de aberturas: 1,89 + 1,20 = 3,09 m²</li>
  <li>Área a pintar: 45,5 m²</li>
  <li>Litros: 45,5 × 2 ÷ 10 = 9,1 L</li>
  <li>Com 10% de margem: 10,0 L</li>
</ul>
<p>Com isso, a compra típica é de duas latas de 3,6 L mais quatro de 0,9 L, ou uma lata de 18 L se você preferir sobras para retoques futuros.</p>

<h2>Por que a margem de 10%</h2>
<p>Ela cobre o que fica no rolo, na bandeja e nos recortes, e a diferença entre o rendimento de catálogo e o rendimento real em parede porosa. Reboco novo e sem pintura absorve mais tinta do que parede já selada.</p>

<h2>Erros que custam dinheiro</h2>
<ul>
  <li><strong>Usar o rendimento da lata inteira.</strong> Uma lata de 18 L com rendimento de 10 m²/L cobre 180 m² em uma demão, não em duas.</li>
  <li><strong>Esquecer o teto.</strong> Em um quarto de 4 × 5 m, o teto são 20 m² a mais.</li>
  <li><strong>Comprar de lotes diferentes.</strong> A cor pode variar entre lotes. Compre tudo de uma vez e guarde uma lata pequena para retoques.</li>
  <li><strong>Ignorar a cor anterior.</strong> Cobrir vermelho ou azul escuro com tinta clara costuma exigir três ou quatro demãos, ou uma demão de fundo.</li>
</ul>

<h2>O que a tinta não resolve</h2>
<p>Tinta não corrige parede úmida, mofo ou reboco solto. Se a parede está esfarelando, o problema é de preparação: lixar, corrigir e aplicar fundo antes de pintar. Pintar por cima só adia o trabalho.</p>
`,
  links: [
    { texto: 'Calculadora de tinta por m²', url: 'https://lulodbeast656.github.io/calculo_obra/tinta/' },
    { texto: 'Custo da construção por estado', url: 'https://lulodbeast656.github.io/calculo_obra/custo-obra/' }
  ],
  faq: [
    {
      q: 'Quantos metros quadrados uma lata de 18 L cobre?',
      a: 'Depende do rendimento e do número de demãos. Com 10 m²/L por demão e duas demãos, uma lata de 18 L cobre cerca de 90 m² de parede.'
    },
    {
      q: 'Tinta premium rende mais?',
      a: 'Em geral sim, e o rótulo informa. Tintas premium costumam ter melhor cobertura, o que pode reduzir o número de demãos necessárias.'
    },
    {
      q: 'Preciso de fundo preparador?',
      a: 'Em parede nova, reboco recente ou quando a tinta antiga está esfarelando, sim. O fundo é um produto separado e não entra na conta da tinta.'
    },
    {
      q: 'A calculadora desconta portas e janelas?',
      a: 'Sim. Ela considera 1,89 m² por porta e 1,20 m² por janela. Se as suas forem maiores, informe a área real na mão.'
    }
  ],
  aviso:
    'O rendimento muda conforme a marca, a cor e a porosidade da parede. Confira sempre o rótulo do produto antes de comprar.',
  fontes: ['Rótulos de fabricantes de tinta', 'Prática de pintura residencial']
};
