import { requisicao } from "./api";

// Atualizado para os novos valores da Enum do Prisma
const PERFIS_VISAO = ["COMPLETA", "PARCIAL", "AUXILIAR"];

function normalizarPerfilVisao(perfil) {
    return PERFIS_VISAO.includes(perfil) ? perfil : "COMPLETA";
}

export async function login(email, senha) {
    const dados = await requisicao("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, senha })
    });

    localStorage.setItem("token", dados.token);

    try {
        const usuario = await requisicao("/usuarios/me");
        
        // Puxa corretamente o perfilVisao da configuração do usuário
        const perfilVisao = normalizarPerfilVisao(
            usuario.configuracao?.perfilVisao
        );

        localStorage.setItem("perfilVisao", perfilVisao);

        aplicarAcessibilidade(perfilVisao);
    } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("perfilVisao");
        aplicarAcessibilidade("COMPLETA");

        throw error;
    }

    return dados;
}

// Atualizado para receber e enviar perfilVisao
export async function cadastrar(nome, email, senha, perfilVisao) {
    const dados = await requisicao("/usuarios", {
        method: "POST",
        body: JSON.stringify({
            nome,
            email,
            senha,
            perfilVisao
        })
    });

    return dados;
}

export function obterToken() {
    return localStorage.getItem("token");
}

export function obterPerfilVisao() {
    return normalizarPerfilVisao(
        localStorage.getItem("perfilVisao")
    );
}

export function aplicarAcessibilidade(perfilVisao) {
    document.body.classList.remove(
        "acessibilidade-completa",
        "acessibilidade-parcial",
        "acessibilidade-auxiliar"
    );

    const perfil = normalizarPerfilVisao(perfilVisao);

    if (perfil === "PARCIAL") {
        document.body.classList.add("acessibilidade-parcial");
    } else if (perfil === "AUXILIAR") {
        document.body.classList.add("acessibilidade-auxiliar");
    } else {
        document.body.classList.add("acessibilidade-completa");
    }
}

export function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("perfilVisao");

    aplicarAcessibilidade("COMPLETA");
}