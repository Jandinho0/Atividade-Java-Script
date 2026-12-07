let estoque = 25;
let unidadeSolicitada = 8;

let estoqueDisponivel = estoque > 0;
let unidadesValida = unidadeSolicitada > 0;
let unidadeSuficiente = estoque >= unidadeSolicitada;
let todoEstoque = estoque === unidadeSolicitada;

console.log("Existe produto em estoque? " + estoqueDisponivel);
console.log("A quantidade solicitada é maio que 0? " + unidadesValida);
console.log("O estoque é suficiente? " + unidadeSuficiente);
console.log("A compra consumirá todo o estoque? " + todoEstoque);



