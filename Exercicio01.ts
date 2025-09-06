// Define uma função 'converterPrecoParaReais1' para calcular o preço de venda de um produto importado.
// Parâmetros:
// - precoEmDolar1: o preço original do produto em dólares (obrigatório).
// - taxaDeCambio1: a cotação do dólar para a conversão (obrigatório).
// - iof1: a alíquota do IOF em porcentagem (opcional, padrão 6.38).
// - lucro1: a margem de lucro desejada em porcentagem (opcional, padrão 45).
// A função retorna um objeto contendo os vários estágios do cálculo do preço.
function converterPrecoParaReais1(precoEmDolar1: number, taxaDeCambio1: number, iof1: number = 6.38, lucro1: number = 45): { precoEmReais1: number, valorIOF1: number, precoComIOF1: number, precoVenda1: number } {
    // Converte o preço de dólar para reais usando a taxa de câmbio.
    const precoEmReais1 = precoEmDolar1 * taxaDeCambio1;
    // Calcula o valor absoluto do IOF com base no preço em reais.
    const valorIOF1 = precoEmReais1 * (iof1 / 100);
    // Calcula o preço de custo em reais, incluindo o IOF.
    const precoComIOF1 = precoEmReais1 + valorIOF1;

    // Calcula o preço final de venda, aplicando a margem de lucro sobre o preço de custo com IOF.
    const precoVenda1 = precoComIOF1 * (1 + lucro1 / 100);

     // Retorna um objeto com todos os valores calculados.
     return { precoEmReais1, valorIOF1, precoComIOF1, precoVenda1 };
}

// Cria um array de objetos, onde cada objeto representa um produto com seu nome e preço em dólares.
const produtos1 = [
    { nome1: "Mouse", precoEmDolar1: 25 },
    { nome1: "Teclado", precoEmDolar1: 40 },
    { nome1: "Monitor", precoEmDolar1: 200 },
    { nome1: "HD Externo", precoEmDolar1: 100 },
    { nome1: "SSD", precoEmDolar1: 120 },
    { nome1: "Placa de Vídeo", precoEmDolar1: 500 },
    { nome1: "Processador", precoEmDolar1: 300 },
    { nome1: "Memória RAM", precoEmDolar1: 80 },
    { nome1: "Fonte", precoEmDolar1: 150 },
    { nome1: "Gabinete", precoEmDolar1: 70 },
];

// Define a taxa de câmbio a ser usada para todos os produtos.
const taxaDeCambio1 = 5.42

// Itera sobre cada 'produto1' no array 'produtos1' para calcular e exibir suas informações de preço.
produtos1.forEach(produto1 => {
    // Chama a função de conversão para o produto atual e desestrutura o objeto retornado em constantes individuais.
    const { precoEmReais1, valorIOF1, precoComIOF1, precoVenda1 } = converterPrecoParaReais1(produto1.precoEmDolar1, taxaDeCambio1);
    // Imprime um relatório detalhado para cada produto no console.
    console.log(`Produto: ${produto1.nome1}`);
    console.log(`Preço em Dólares: $${produto1.precoEmDolar1?.toFixed(2)}`);
    console.log(`Preço em Reais (sem IOF): R$ ${precoEmReais1.toFixed(2)}`);
    console.log(`Valor do IOF: R$ ${valorIOF1.toFixed(2)}`);
    console.log(`Preço final com IOF: R$ ${precoComIOF1.toFixed(2)}`);
    // Imprime o preço de venda e adiciona uma quebra de linha ('\n') para separar os relatórios dos produtos.
    console.log(`Preço de venda (com 45% de lucro): R$ ${precoVenda1.toFixed(2)}\n`);
});