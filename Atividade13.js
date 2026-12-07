const cupomCorreto = "FULLSTACK20";
const percentualDesconto = 20;


let cupomInformado = "FULLSTACK20";
let valorCompra = 250;
let cupomAtivo = true;
let cupomUtilizado = false;


let valorDesconto = valorCompra * (percentualDesconto / 100);
let valorPromocional = valorCompra - valorDesconto;


let cupomAutorizado =
    cupomInformado === cupomCorreto &&
    valorCompra >= 150 &&
    cupomAtivo === true &&
    cupomUtilizado === false;


console.log("Valor da compra: R$", valorCompra);
console.log("Valor do desconto: R$", valorDesconto);
console.log("Valor com desconto: R$", valorPromocional);

console.log("Cupom autorizado:", cupomAutorizado);