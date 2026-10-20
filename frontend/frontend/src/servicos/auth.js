
import { requisicao } from "./api";

const PERFIS_VISAO = ["SISTEMA", "PARCIAL", "AUXILIAR"];

function normalizarPerfilVisao(perfil) {
    return PERFIS_VISAO.includes(perfil) ? perfil : "SISTEMA";
}

export async function login(email, senha) {
    const dados = await requisicao("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, senha })
    });

    localStorage.setItem("token", dados.token);

    try {
        const usuario = await requisicao("/usuarios/me");
        const perfilVisao = normalizarPerfilVisao(
            usuario.configuracao?.tema
        );

        localStorage.setItem("tipoUsuario", usuario.tipoUsuario);
        localStorage.setItem("perfilVisao", perfilVisao);

        aplicarAcessibilidade(perfilVisao);
    } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("tipoUsuario");
        localStorage.removeItem("perfilVisao");
        aplicarAcessibilidade("SISTEMA");

        throw error;
    }

    return dados;
}

export async function cadastrar(nome, email, senha, tipoUsuario) {
    const dados = await requisicao("/usuarios", {
        method: "POST",
        body: JSON.stringify({
            nome,
            email,
            senha,
            tipoUsuario
        })
    });

    return dados;
}

export function obterToken() {
    return localStorage.getItem("token");
}

export function obterTipoUsuario() {
    return localStorage.getItem("tipoUsuario");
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
    localStorage.removeItem("tipoUsuario");
    localStorage.removeItem("perfilVisao");

    aplicarAcessibilidade("SISTEMA");
}
