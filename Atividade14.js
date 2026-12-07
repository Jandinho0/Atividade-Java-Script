let idade = 28;
let rendaMensal = 3500;
let valorEmprestimo = 12000;
let quantidadeParcelas = 24;

let possuiRestricoes = false;
let empregoFormal = true;
let rendaComprovada = true;

let valorParcela = valorEmprestimo / quantidadeParcelas;
let comprometimentoRenda = (valorParcela / rendaMensal) * 100;

let parcelaMaxima = rendaMensal * 0.30;

let emprestimoAprovado =
    idade >= 18 &&
    idade <= 65 &&
    rendaMensal >= 2000 &&
    valorParcela <= parcelaMaxima &&
    possuiRestricoes === false &&
    (empregoFormal === true || rendaComprovada === true);

console.log("Valor da parcela: R$", valorParcela);
console.log("Comprometimento da renda:",
    comprometimentoRenda + "%");
console.log("Parcela máxima permitida: R$", parcelaMaxima);
console.log("Empréstimo aprovado:", emprestimoAprovado);