export default {
  slug: 'precificar-produto-marketplace',
  titulo: 'Como precificar um produto para vender em marketplace',
  resumo:
    'A fórmula que evita vender no prejuízo: separar custo do produto, custos da venda e custos fixos, e calcular o preço a partir da margem que você quer.',
  categoria: 'vendas',
  corpo: `
<p>O erro mais comum de quem começa a vender em marketplace é calcular o lucro em cima do custo do produto. Some o custo, aplique um percentual e anuncie. Como comissão, imposto, frete e taxa fixa incidem sobre o preço de venda, não sobre o custo, essa conta quase sempre termina em margem menor do que a esperada — ou em prejuízo.</p>

<h2>Os três grupos de custo</h2>
<p>Para precificar direito, separe os custos em três grupos:</p>
<ul>
  <li><strong>Custo do produto:</strong> o que você paga ao fornecedor, mais embalagem.</li>
  <li><strong>Custos da venda:</strong> comissão da plataforma, taxa fixa por item, frete pago por você e imposto. Todos incidem sobre a venda.</li>
  <li><strong>Custos fixos:</strong> aluguel, contador, internet, sistemas, pró-labore. Não mudam com a quantidade vendida e são pagos com a margem de contribuição.</li>
</ul>

<h2>A fórmula do preço</h2>
<p>Se você quer uma margem de lucro de 20% sobre o preço de venda, e a comissão mais o imposto somam 20%, então esses 40% do preço são consumidos antes de pagar o custo. O preço precisa ser:</p>
<p><strong>preço = custos do produto e da venda em reais ÷ (1 − soma dos percentuais)</strong></p>
<p>No exemplo: custo do produto e embalagem de R$ 42,00, comissão de 14%, imposto de 6% e margem desejada de 20%.</p>
<ul>
  <li>Soma dos percentuais: 14% + 6% + 20% = 40%</li>
  <li>Preço = 42 ÷ 0,60 = R$ 70,00</li>
  <li>Comissão: R$ 9,80</li>
  <li>Imposto: R$ 4,20</li>
  <li>Lucro: R$ 14,00, exatamente 20% do preço</li>
</ul>

<h2>Margem não é markup</h2>
<p>Markup é o percentual que você soma sobre o custo. Margem é o percentual que sobra do preço de venda. Um markup de 100% dobra o custo, mas a margem resultante é de 50%, não de 100%.</p>
<p>Na precificação, o indicador que interessa é a margem: ela mostra quanto do preço é lucro. O markup serve apenas como atalho para chegar ao preço.</p>

<h2>O que entra na conta da margem</h2>
<p>Se o frete sai do seu bolso, ele entra como custo. Se a plataforma cobra taxa fixa por item, ela entra como custo. Se você vende como MEI ou ME, o imposto incide sobre a venda, não sobre o lucro.</p>

<h2>Ponto de equilíbrio</h2>
<p>Preço e margem não dizem se o negócio fecha. Para isso, divida os custos fixos mensais pela margem de contribuição por unidade. Com custos fixos de R$ 3.000 e margem de R$ 18 por unidade, você precisa vender 167 unidades por mês para empatar. Abaixo disso, a operação dá prejuízo mesmo com margem positiva em cada venda.</p>

<h2>Erros que aparecem no extrato</h2>
<ul>
  <li><strong>Esquecer o imposto.</strong> É o item mais esquecido e o que mais corrói a margem.</li>
  <li><strong>Ignorar a taxa fixa.</strong> Em produtos baratos, a taxa fixa por item pode representar mais de 10% do preço.</li>
  <li><strong>Não contar o frete.</strong> Frete grátis obrigatório muda a conta de forma relevante.</li>
  <li><strong>Usar o preço do concorrente como referência de lucro.</strong> O concorrente pode estar vendendo no prejuízo para ganhar posição.</li>
</ul>
`,
  links: [
    { texto: 'Calculadora de preço de venda', url: 'https://lulodbeast656.github.io/lucro-por-venda/preco-de-venda/' },
    { texto: 'Calculadora de margem e markup', url: 'https://lulodbeast656.github.io/lucro-por-venda/margem-markup/' },
    { texto: 'Calculadora de ponto de equilíbrio', url: 'https://lulodbeast656.github.io/lucro-por-venda/ponto-de-equilibrio/' }
  ],
  faq: [
    {
      q: 'Margem e markup são a mesma coisa?',
      a: 'Não. Markup é o quanto você soma sobre o custo; margem é o quanto sobra do preço de venda. Um markup de 100% dá margem de 50%.'
    },
    {
      q: 'Devo usar a margem desejada ou o preço do concorrente?',
      a: 'Use a margem para saber o piso. Se o preço do concorrente ficar abaixo dele, você vende no prejuízo.'
    },
    {
      q: 'O imposto entra mesmo?',
      a: 'Sim, e é o erro mais comum. Se você vende como MEI ou ME, o imposto incide sobre a venda, não sobre o lucro.'
    },
    {
      q: 'E os custos fixos, onde entram?',
      a: 'Eles não entram no preço de venda, porque não mudam com a quantidade. Entram no ponto de equilíbrio.'
    }
  ],
  aviso:
    'As taxas de cada plataforma mudam com frequência. Confira no painel da sua loja antes de precificar.',
  fontes: ['Regras gerais de precificação', 'Tabelas públicas de comissão dos marketplaces']
};
