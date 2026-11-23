const API_URL = "http://192.168.2.100:3000";

export async function requisicao(endpoint, opcoes = {}) {
    const token = localStorage.getItem("token");

    const resposta = await fetch(`${API_URL}${endpoint}`, {
        ...opcoes,
        headers: {
            "Content-Type": "application/json",
            ...(token
                ? {
                    Authorization: `Bearer ${token}`
                }
                : {}),
            ...(opcoes.headers || {})
        }
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            dados.message || "Ocorreu um erro na requisição."
        );
    }

    return dados;
}