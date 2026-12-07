let preçoproduto = 350;
let desconto = 15;
let parcelas = 3;

let valordesconto = preçoproduto * (desconto / 100);
let valorfinal = preçoproduto - valordesconto;
let valorparcelas = valorfinal / parcelas;

console.log("O valor original é R$ " + preçoproduto);
console.log("O valor do desconto é R$ " + valordesconto);
console.log("O valor final é R$ " + valorfinal);
console.log("O valor da parcela é R$ " + valorparcelas);