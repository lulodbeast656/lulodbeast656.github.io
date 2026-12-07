export default {
  slug: 'cubagem-e-peso-taxado',
  titulo: 'Cubagem e peso taxado: por que a caixa define o frete',
  resumo:
    'O que é peso cubado, como a transportadora escolhe entre o peso da balança e o volume da caixa, e como reduzir o custo de envio sem trocar de transportadora.',
  categoria: 'vendas',
  corpo: `
<p>Quem vende produto leve e volumoso costuma se surpreender com o frete. A caixa pesa 3 kg na balança, mas a transportadora cobra como se fossem 7 kg. Isso não é erro: é a cubagem, uma regra que transforma volume em peso para cobrar pelo espaço ocupado.</p>

<h2>O que é peso cubado</h2>
<p>Peso cubado é o peso calculado a partir do volume da caixa. A transportadora multiplica o volume em metros cúbicos por um fator de cubagem, em quilogramas por metro cúbico. O resultado é o peso que ela considera para tarifar.</p>
<p>Os Correios usam 300 kg/m³. Outras transportadoras operam com fatores entre 200 e 333 kg/m³. O fator é definido em contrato e precisa ser conferido antes de fechar o envio.</p>

<h2>Como a transportadora decide</h2>
<p>Ela compara o peso real da balança com o peso cubado e cobra pelo maior dos dois. Se a caixa é grande para o produto, o peso cubado vence. Se o produto é denso, o peso real vence.</p>

<h2>Exemplo</h2>
<p>Caixa de 20 × 30 × 40 cm, peso real de 3 kg, fator de 300 kg/m³:</p>
<ul>
  <li>Volume: 20 × 30 × 40 ÷ 1.000.000 = 0,024 m³</li>
  <li>Peso cubado: 0,024 × 300 = 7,2 kg</li>
  <li>Peso taxado: 7,2 kg, porque é maior que os 3 kg da balança</li>
</ul>
<p>A mesma caixa com 9 kg de produto seria cobrada por 9 kg, porque o peso real supera o cubado.</p>

<h2>O efeito da caixa menor</h2>
<p>Reduzir a caixa costuma reduzir mais o frete do que qualquer ajuste de peso. Uma caixa de 15 × 20 × 30 cm tem 0,009 m³ e peso cubado de 2,7 kg: nesse caso, um produto de 3 kg seria cobrado pelos 3 kg da balança, e não pelos 7,2 kg da caixa maior.</p>
<p>Por isso, escolher a embalagem correta é uma decisão de custo, não apenas de apresentação.</p>

<h2>Onde a cubagem aparece</h2>
<ul>
  <li><strong>Correios e transportadoras:</strong> em praticamente todos os envios.</li>
  <li><strong>Marketplaces:</strong> o Mercado Livre considera peso e dimensões do pacote final e pode cobrar pelo peso cúbico.</li>
  <li><strong>Frete próprio:</strong> se você entrega com motoboy ou transportadora, a regra também vale.</li>
</ul>

<h2>Como usar isso na precificação</h2>
<p>Antes de definir o preço, simule o envio com a caixa real. Um produto que cabe em uma caixa menor pode ter margem muito melhor do que o mesmo produto em uma caixa maior, mesmo com o mesmo custo de fabricação.</p>
<p>Não esqueça: a caixa menor também reduz o custo de embalagem e o risco de avaria, porque há menos espaço para o produto se movimentar.</p>

<h2>Um caso prático</h2>
<p>Imagine um produto de 2,5 kg vendido em uma caixa de 25 × 25 × 30 cm. O volume é 0,01875 m³ e o peso cubado, com fator 300, é 5,6 kg. A transportadora cobra por 5,6 kg, não por 2,5 kg. Se o mesmo produto couber em uma caixa de 20 × 20 × 20 cm, o volume cai para 0,008 m³ e o peso cubado para 2,4 kg: nesse caso, o peso taxado passa a ser o da balança, 2,5 kg.</p>
<p>A diferença entre as duas caixas é de mais de 3 kg de frete, o que em uma operação com muitas vendas representa uma redução de custo relevante sem nenhum investimento.</p>

<h2>Cuidados na medição</h2>
<ul>
  <li><strong>Meça a caixa fechada.</strong> Abas abertas e fita mal aplicada aumentam as dimensões cobradas.</li>
  <li><strong>Considere o peso da embalagem.</strong> O peso real é o do produto mais a caixa, não só o do produto.</li>
  <li><strong>Confira o fator do contrato.</strong> Usar o fator errado leva a estimativas de frete que não batem com a cobrança.</li>
  <li><strong>Arredonde para cima.</strong> As transportadoras costumam arredondar o peso taxado para a faixa seguinte.</li>
</ul>
`,
  links: [
    { texto: 'Calculadora de cubagem e peso taxado', url: 'https://lulodbeast656.github.io/lucro-por-venda/cubagem/' },
    { texto: 'Calculadora de custos do Mercado Livre', url: 'https://lulodbeast656.github.io/lucro-por-venda/custos-mercado-livre/' }
  ],
  faq: [
    {
      q: 'O que é peso cubado?',
      a: 'É o peso calculado a partir do volume da caixa, multiplicado pelo fator de cubagem da transportadora. Se ele supera o peso da balança, é o que vale para tarifar.'
    },
    {
      q: 'Qual fator de cubagem devo usar?',
      a: 'Depende da transportadora. Os Correios usam 300 kg/m³. Outras operam entre 200 e 333 kg/m³. Confira no contrato ou no painel.'
    },
    {
      q: 'Como reduzir o peso taxado?',
      a: 'Usando a menor caixa possível e evitando espaço vazio. Uma caixa menor costuma reduzir mais o frete do que qualquer ajuste de peso.'
    },
    {
      q: 'O marketplace usa peso cubado?',
      a: 'Sim, na maioria dos casos. O Mercado Livre, por exemplo, considera o peso e as dimensões do pacote final.'
    }
  ],
  aviso:
    'O fator de cubagem varia por transportadora e por contrato. Confira o valor usado pela sua operação antes de precificar com base no resultado.',
  fontes: ['Prática de transporte de cargas', 'Regras de cubagem divulgadas por transportadoras']
};
