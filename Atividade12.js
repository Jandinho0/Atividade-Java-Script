let perfil = "editor";
let autenticado = true;
let bloqueado = false;

let podeVisualizar;
let podeEditar;
let podeExcluir;

podeVisualizar = autenticado && !bloqueado;
podeEditar = autenticado && !bloqueado &&
    (perfil === "administrador" || perfil === "editor");
podeExcluir = autenticado && !bloqueado &&
    perfil === "admnistrador";

    console.log("Pode visualizar:", podeVisualizar);
    console.log("Pode Editar:", podeEditar);
    console.log("Pode excluir:", podeExcluir);

    