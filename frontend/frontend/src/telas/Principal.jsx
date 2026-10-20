
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { requisicao } from "../servicos/api";
import { converterBraile } from "../servicos/braile";
import { listarHistorico } from "../servicos/historico";
import {
    listarFavoritos,
    criarFavorito,
    removerFavorito
} from "../servicos/favorito";
import { logout } from "../servicos/auth";

import "../estilos/principal.css";

function Principal() {
    const navigate = useNavigate();
    const location = useLocation();

    const [texto, setTexto] = useState("");
    const [modo, setModo] = useState("");
    const [velocidadeLeitura, setVelocidadeLeitura] = useState(1000);

    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState("");
    const [resultado, setResultado] = useState(null);

    const [abaAtiva, setAbaAtiva] = useState("traducao");
    const [historico, setHistorico] = useState([]);
    const [favoritos, setFavoritos] = useState([]);
    const [favoritoAtual, setFavoritoAtual] = useState(null);

    useEffect(() => {
        async function carregarDados() {
            try {
                const [dadosHistorico, dadosFavoritos] =
                    await Promise.all([
                        listarHistorico(),
                        listarFavoritos()
                    ]);

                setHistorico(dadosHistorico);
                setFavoritos(dadosFavoritos);
            } catch (error) {
                console.error(
                    "Erro ao carregar histórico e favoritos:",
                    error
                );
            }

            try {
                const usuario = await requisicao("/usuarios/me");

                setVelocidadeLeitura(
                    usuario.configuracao?.velocidadeLeitura ?? 1000
                );
            } catch (error) {
                console.error(
                    "Erro ao carregar a configuração de leitura:",
                    error
                );
            }
        }

        carregarDados();
    }, []);

    useEffect(() => {
        if (location.state?.texto) {
            setTexto(location.state.texto);
            setAbaAtiva("traducao");

            navigate(location.pathname, {
                replace: true,
                state: null
            });
        }
    }, [location, navigate]);

    async function handleConverter() {
        setErro("");
        setResultado(null);
        setFavoritoAtual(null);

        if (!texto.trim()) {
            setErro("Digite um texto para realizar a conversão.");
            return;
        }

        if (!modo) {
            setErro("Selecione um modo de funcionamento.");
            return;
        }

        const velocidade = Number(velocidadeLeitura);

        if (
            !Number.isInteger(velocidade) ||
            velocidade < 100 ||
            velocidade > 5000
        ) {
            setErro(
                "A velocidade deve ser um número inteiro entre 100 e 5000 ms."
            );
            return;
        }

        setCarregando(true);

        try {
            const dados = await converterBraile(
    texto,
    modo,
    velocidadeLeitura
);

            setResultado(dados);

            const [dadosHistorico, dadosFavoritos] =
                await Promise.all([
                    listarHistorico(),
                    listarFavoritos()
                ]);

            setHistorico(dadosHistorico);
            setFavoritos(dadosFavoritos);

            const favoritoEncontrado = dadosFavoritos.find(
                (favorito) => favorito.texto === dados.texto
            );

            setFavoritoAtual(favoritoEncontrado || null);
        } catch (error) {
            setErro(error.message);
        } finally {
            setCarregando(false);
        }
    }

    async function handleFavoritar() {
        if (!resultado?.texto) {
            return;
        }

        try {
            if (favoritoAtual) {
                await removerFavorito(favoritoAtual.id);

                setFavoritoAtual(null);

                const dadosFavoritos = await listarFavoritos();
                setFavoritos(dadosFavoritos);

                return;
            }

            const favorito = await criarFavorito(
                resultado.texto,
                resultado.texto
            );

            setFavoritoAtual(favorito);

            setFavoritos((favoritosAtuais) => [
                favorito,
                ...favoritosAtuais
            ]);
        } catch (error) {
            setErro(error.message);
        }
    }

    function handleRetraduzir(item) {
        setTexto(item.textoOriginal);

        let modoHistorico = "automatico";

        try {
            const dadosESP = JSON.parse(item.dadosESP);

            if (dadosESP?.modo === "manual") {
                modoHistorico = "manual";
            }
        } catch {
            modoHistorico = "automatico";
        }

        setModo(modoHistorico);
        setAbaAtiva("traducao");
        setResultado(null);
        setFavoritoAtual(null);
        setErro("");
    }

    function handleUsarFavorito(favorito) {
        setTexto(favorito.texto);
        setAbaAtiva("traducao");
        setResultado(null);
        setFavoritoAtual(favorito);
        setErro("");
    }

    async function handleRemoverFavorito(id) {
        try {
            await removerFavorito(id);

            const dadosFavoritos = await listarFavoritos();
            setFavoritos(dadosFavoritos);

            if (favoritoAtual?.id === id) {
                setFavoritoAtual(null);
            }
        } catch (error) {
            setErro(error.message);
        }
    }

    function handleTrocarAba(aba) {
        setAbaAtiva(aba);
        setErro("");
    }

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <main className="principal-page">
            <header className="principal-navbar">
                <Link
                    to="/principal"
                    className="principal-logo"
                    aria-label="CECODE"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </Link>

                <nav className="principal-nav">
                    <Link to="/principal" className="active">
                        Início
                    </Link>

                    <Link to="/historico">
                        Histórico
                    </Link>

                    <Link to="/perfil">
                        Perfil
                    </Link>
                </nav>

                <div className="principal-actions">
                    <button
                        type="button"
                        className="principal-logout"
                        onClick={handleLogout}
                    >
                        Sair
                    </button>

                    <Link to="/perfil" className="principal-menu">
                        Minha conta
                    </Link>
                </div>
            </header>

            <section className="principal-content">
                <div className="principal-brand">
                    <h1>CECODE</h1>

                    <p>
                        Ferramenta para auxílio da aprendizagem do braile.
                    </p>
                </div>

                <div className="principal-tabs">
                    <button
                        type="button"
                        className={
                            abaAtiva === "traducao"
                                ? "principal-tab active"
                                : "principal-tab"
                        }
                        onClick={() => handleTrocarAba("traducao")}
                    >
                        Tradução
                    </button>

                    <button
                        type="button"
                        className={
                            abaAtiva === "historico"
                                ? "principal-tab active"
                                : "principal-tab"
                        }
                        onClick={() => handleTrocarAba("historico")}
                    >
                        Histórico
                    </button>

                    <button
                        type="button"
                        className={
                            abaAtiva === "favoritos"
                                ? "principal-tab active"
                                : "principal-tab"
                        }
                        onClick={() => handleTrocarAba("favoritos")}
                    >
                        Favoritos
                    </button>
                </div>

                {abaAtiva === "traducao" && (
                    <section className="converter-card">
                        <div className="converter-header">
                            <div>
                                <span className="converter-label">
                                    CONVERSOR
                                </span>

                                <h2>Texto para braile</h2>
                            </div>

                            <div
                                className={
                                    resultado?.envio?.conectado
                                        ? "device-status connected"
                                        : "device-status disconnected"
                                }
                            >
                                <span></span>

                                {resultado?.envio?.conectado
                                    ? "Dispositivo conectado"
                                    : "Dispositivo desconectado"}
                            </div>
                        </div>

                        <div className="converter-body">
                            <label htmlFor="texto">
                                Texto
                            </label>

                            <textarea
                                id="texto"
                                value={texto}
                                onChange={(event) =>
                                    setTexto(event.target.value)
                                }
                                placeholder="Digite o texto que deseja converter para braile..."
                            />

                            <div className="converter-options">
                                <div className="option-group">
                                    <label htmlFor="modo">
                                        Modo de funcionamento
                                    </label>

                                    <select
                                        id="modo"
                                        value={modo}
                                        onChange={(event) =>
                                            setModo(event.target.value)
                                        }
                                    >
                                        <option value="">
                                            Selecione um modo
                                        </option>

                                        <option value="automatico">
                                            Automático
                                        </option>

                                        <option value="manual">
                                            Manual
                                        </option>
                                    </select>
                                </div>

                                <div className="option-group">
                                    <label htmlFor="velocidade">
                                        Velocidade de leitura (ms)
                                    </label>

                                    <input
                                        id="velocidade"
                                        type="number"
                                        min="100"
                                        max="5000"
                                        step="100"
                                        value={velocidadeLeitura}
                                        onChange={(event) =>
                                            setVelocidadeLeitura(
                                                event.target.value
                                            )
                                        }
                                    /> 
                                </div>
                            </div>

                            {erro && (
                                <p className="converter-error">
                                    {erro}
                                </p>
                            )}

                            <button
                                type="button"
                                className="converter-button"
                                onClick={handleConverter}
                                disabled={carregando}
                            >
                                {carregando
                                    ? "Convertendo..."
                                    : "Converter e enviar"}
                            </button>

                            {resultado && (
                                <div className="converter-result">
                                    <div className="converter-result-header">
                                        <div>
                                            <span className="converter-label">
                                                RESULTADO
                                            </span>

                                            <h3>
                                                Conversão realizada com sucesso
                                            </h3>
                                        </div>

                                        <button
                                            type="button"
                                            className={
                                                favoritoAtual
                                                    ? "favorite-button active"
                                                    : "favorite-button"
                                            }
                                            onClick={handleFavoritar}
                                            aria-label={
                                                favoritoAtual
                                                    ? "Remover dos favoritos"
                                                    : "Adicionar aos favoritos"
                                            }
                                        >
                                            {favoritoAtual ? "♥" : "♡"}
                                        </button>
                                    </div>

                                    {Array.isArray(resultado.dadosESP) && (
                                        <div className="result-cells">
                                            {resultado.dadosESP.map(
                                                (celula, index) => (
                                                    <div
                                                        className="result-cell"
                                                        key={index}
                                                    >
                                                        {celula.map(
                                                            (ponto, pontoIndex) => (
                                                                <span
                                                                    key={pontoIndex}
                                                                    className={
                                                                        ponto
                                                                            ? "braile-point active"
                                                                            : "braile-point"
                                                                    }
                                                                />
                                                            )
                                                        )}
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    )}

                                    <p className="result-message">
                                        {resultado.envio?.mensagem}
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {abaAtiva === "historico" && (
                    <section className="principal-tab-card">
                        <div className="principal-tab-card-header">
                            <div>
                                <span className="converter-label">
                                    HISTÓRICO
                                </span>

                                <h2>Conversões recentes</h2>
                            </div>

                            <Link
                                to="/historico"
                                className="principal-tab-card-link"
                            >
                                Ver histórico completo
                            </Link>
                        </div>

                        <div className="principal-history-list">
                            {historico.length === 0 ? (
                                <p>
                                    Nenhuma conversão realizada ainda.
                                </p>
                            ) : (
                                historico.slice(0, 5).map((item) => (
                                    <div
                                        className="principal-history-item"
                                        key={item.id}
                                    >
                                        <div>
                                            <h3>{item.textoOriginal}</h3>
                                            <span>Conversão realizada</span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => handleRetraduzir(item)}
                                        >
                                            Retraduzir
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>
                )}

                {abaAtiva === "favoritos" && (
                    <section className="principal-tab-card">
                        <div className="principal-tab-card-header">
                            <div>
                                <span className="converter-label">
                                    FAVORITOS
                                </span>

                                <h2>Textos favoritos</h2>
                            </div>
                        </div>

                        <div className="principal-history-list">
                            {favoritos.length === 0 ? (
                                <p>Nenhum texto favorito ainda.</p>
                            ) : (
                                favoritos.map((favorito) => (
                                    <div
                                        className="principal-history-item"
                                        key={favorito.id}
                                    >
                                        <div>
                                            <h3>{favorito.titulo}</h3>
                                            <span>{favorito.texto}</span>
                                        </div>

                                        <div className="favorite-actions">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleUsarFavorito(favorito)
                                                }
                                            >
                                                Usar texto
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleRemoverFavorito(
                                                        favorito.id
                                                    )
                                                }
                                            >
                                                Remover
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>
                )}
            </section>

            <footer className="principal-footer">
                <div className="principal-footer-main">
                    <div className="principal-footer-brand">
                        <div className="principal-footer-logo">
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <h3>CECODE</h3>

                        <p>
                            Ferramenta para auxílio da aprendizagem do braile.
                        </p>
                    </div>

                    <div className="principal-footer-column">
                        <h4>Navegação</h4>

                        <Link to="/principal">Início</Link>
                        <Link to="/historico">Histórico</Link>
                        <Link to="/perfil">Perfil</Link>
                    </div>

                    <div className="principal-footer-column">
                        <h4>Projeto</h4>

                        <Link to="/">Sobre o CECODE</Link>
                        <a href="#repositor">Repositório</a>
                    </div>
                </div>

                <div className="principal-footer-bottom">
                    <span>© 2026 CECODE</span>
                    <span>Projeto acadêmico</span>
                </div>
            </footer>
        </main>
    );
}

export default Principal;
