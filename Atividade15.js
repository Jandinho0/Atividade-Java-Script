
let precoUnitario = 120;
let quantidadeSolicitada = 3;
let quantidadeEstoque = 10;
let percentualDesconto = 10;
let valorFrete = 25;
let saldoDisponivel = 400;

let autenticado = true;
let contaBloqueada = false;
let clientePremium = false;
let enderecoValido = true;
let pagamentoAutorizado = true;

let subTotal = precoUnitario * quantidadeSolicitada;
let valorDesconto = subTotal * (percentualDesconto / 100);
let subTotalDesconto = subTotal - valorDesconto;

let ValorComFrete = subTotalDesconto + valorFrete;
let ValorSemFrete = subTotalDesconto;

let freteGratis = subTotalDesconto >= 300 || clientePremium;

let valorTotalPedido = subTotalDesconto + (valorFrete * !freteGratis);

let PedidoRealizado =
    autenticado === true &&
    contaBloqueada === false &&
    quantidadeSolicitada > 0 &&
    quantidadeEstoque >= quantidadeSolicitada &&
    enderecoValido === true &&
    pagamentoAutorizado === true &&
    saldoDisponivel >= valorTotalPedido;

console.log("Subtotal: R$", subTotal);
console.log("Desconto: R$", valorDesconto);
console.log("Subtotal com desconto: R$", subTotalDesconto);
console.log("Total com frete: R$", ValorComFrete);
console.log("Total sem frete: R$", ValorSemFrete);
console.log("Frete grátis:", freteGratis);
console.log("Valor final do pedido: R$", valorTotalPedido);
console.log("Pedido aprovado:", PedidoRealizado);
