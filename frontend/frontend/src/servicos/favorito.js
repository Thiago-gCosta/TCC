import { requisicao } from "./api";

export async function listarFavoritos() {
    return await requisicao("/favoritos");
}

export async function criarFavorito(titulo, texto) {
    return await requisicao("/favoritos", {
        method: "POST",
        body: JSON.stringify({
            titulo,
            texto
        })
    });
}

export async function buscarFavoritoPorId(id) {
    return await requisicao(`/favoritos/${id}`);
}

export async function removerFavorito(id) {
    return await requisicao(`/favoritos/${id}`, {
        method: "DELETE"
    });
}