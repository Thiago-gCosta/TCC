import { requisicao } from "./api";

export async function listarHistorico() {
    return await requisicao("/historicos");
}

export async function buscarHistoricoPorId(id) {
    return await requisicao(`/historicos/${id}`);
}