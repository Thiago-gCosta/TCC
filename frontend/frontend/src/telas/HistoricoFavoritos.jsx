import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { listarHistorico } from "../servicos/historico";
import {
    listarFavoritos,
    removerFavorito
} from "../servicos/favorito";
import { logout } from "../servicos/auth";

import "../estilos/historicoFavoritos.css";

const ITENS_POR_PAGINA = 10;

function HistoricoFavoritos() {
    const navigate = useNavigate();

    const [abaAtiva, setAbaAtiva] = useState("historico");
    const [historico, setHistorico] = useState([]);
    const [favoritos, setFavoritos] = useState([]);
    const [paginaAtual, setPaginaAtual] = useState(1);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        async function carregarDados() {
            try {
                const [
                    dadosHistorico,
                    dadosFavoritos
                ] = await Promise.all([
                    listarHistorico(),
                    listarFavoritos()
                ]);

                setHistorico(dadosHistorico);
                setFavoritos(dadosFavoritos);
            } catch (error) {
                setErro(error.message);
            } finally {
                setCarregando(false);
            }
        }

        carregarDados();
    }, []);

    const totalPaginas = Math.ceil(
        historico.length / ITENS_POR_PAGINA
    );

    const indiceInicial =
        (paginaAtual - 1) * ITENS_POR_PAGINA;

    const historicoPaginado = historico.slice(
        indiceInicial,
        indiceInicial + ITENS_POR_PAGINA
    );

    function handleRetraduzir(item) {
        navigate("/principal", {
            state: {
                texto: item.textoOriginal
            }
        });
    }

    function handleUsarFavorito(favorito) {
        navigate("/principal", {
            state: {
                texto: favorito.texto
            }
        });
    }

    async function handleRemoverFavorito(id) {
        try {
            await removerFavorito(id);

            setFavoritos((favoritosAtuais) =>
                favoritosAtuais.filter(
                    (favorito) => favorito.id !== id
                )
            );
        } catch (error) {
            setErro(error.message);
        }
    }

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <main className="historico-favoritos-page">
            <header className="historico-favoritos-navbar">
                <Link
                    to="/principal"
                    className="historico-favoritos-logo"
                    aria-label="CECODE"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </Link>

                <nav className="historico-favoritos-nav">
                    <Link to="/principal">
                        Início
                    </Link>

                    <Link
                        to="/historico"
                        className="active"
                    >
                        Histórico
                    </Link>

                    <Link to="/perfil">
                        Perfil
                    </Link>
                </nav>

                <div className="historico-favoritos-actions">
                    <button
                        type="button"
                        className="historico-favoritos-logout"
                        onClick={handleLogout}
                    >
                        Sair
                    </button>

                    <Link
                        to="/perfil"
                        className="historico-favoritos-menu"
                    >
                        Minha conta
                    </Link>
                </div>
            </header>

            <section className="historico-favoritos-content">
                <div className="historico-favoritos-brand">
                    <h1>CECODE</h1>

                    <p>
                        Histórico de conversões e textos favoritos.
                    </p>
                </div>

                <div className="historico-favoritos-tabs">
                    <button
                        type="button"
                        className={
                            abaAtiva === "historico"
                                ? "historico-favoritos-tab active"
                                : "historico-favoritos-tab"
                        }
                        onClick={() => {
                            setAbaAtiva("historico");
                            setPaginaAtual(1);
                            setErro("");
                        }}
                    >
                        Histórico
                    </button>

                    <button
                        type="button"
                        className={
                            abaAtiva === "favoritos"
                                ? "historico-favoritos-tab active"
                                : "historico-favoritos-tab"
                        }
                        onClick={() => {
                            setAbaAtiva("favoritos");
                            setErro("");
                        }}
                    >
                        Favoritos
                    </button>
                </div>

                {erro && (
                    <p className="historico-favoritos-error">
                        {erro}
                    </p>
                )}

                {carregando ? (
                    <section className="historico-favoritos-card">
                        <div className="historico-favoritos-empty">
                            <h3>
                                Carregando...
                            </h3>
                        </div>
                    </section>
                ) : (
                    <>
                        {abaAtiva === "historico" && (
                            <section className="historico-favoritos-card">
                                <div className="historico-favoritos-card-header">
                                    <div>
                                        <span className="historico-favoritos-label">
                                            REGISTROS
                                        </span>

                                        <h2>
                                            Histórico de conversões
                                        </h2>
                                    </div>
                                </div>

                                <div className="historico-favoritos-list">
                                    {historico.length === 0 ? (
                                        <div className="historico-favoritos-empty">
                                            <h3>
                                                Nenhuma conversão registrada
                                            </h3>

                                            <p>
                                                As conversões realizadas aparecerão aqui.
                                            </p>

                                            <Link to="/principal">
                                                Realizar uma conversão
                                            </Link>
                                        </div>
                                    ) : (
                                        historicoPaginado.map(
                                            (item) => (
                                                <div
                                                    className="historico-favoritos-item"
                                                    key={item.id}
                                                >
                                                    <div className="historico-favoritos-item-content">
                                                        <h3>
                                                            {item.textoOriginal}
                                                        </h3>

                                                        <span>
                                                            {new Date(
                                                                item.dataConversao
                                                            ).toLocaleString(
                                                                "pt-BR"
                                                            )}
                                                        </span>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleRetraduzir(
                                                                item
                                                            )
                                                        }
                                                    >
                                                        Retraduzir
                                                    </button>
                                                </div>
                                            )
                                        )
                                    )}
                                </div>

                                {totalPaginas > 1 && (
                                    <div className="historico-paginacao">
                                        {Array.from(
                                            { length: totalPaginas },
                                            (_, index) => (
                                                <button
                                                    key={index}
                                                    type="button"
                                                    className={
                                                        paginaAtual === index + 1
                                                            ? "historico-pagina active"
                                                            : "historico-pagina"
                                                    }
                                                    onClick={() =>
                                                        setPaginaAtual(
                                                            index + 1
                                                        )
                                                    }
                                                    aria-label={`Página ${index + 1}`}
                                                />
                                            )
                                        )}
                                    </div>
                                )}
                            </section>
                        )}

                        {abaAtiva === "favoritos" && (
                            <section className="historico-favoritos-card">
                                <div className="historico-favoritos-card-header">
                                    <div>
                                        <span className="historico-favoritos-label">
                                            FAVORITOS
                                        </span>

                                        <h2>
                                            Textos favoritos
                                        </h2>
                                    </div>
                                </div>

                                <div className="historico-favoritos-list">
                                    {favoritos.length === 0 ? (
                                        <div className="historico-favoritos-empty">
                                            <h3>
                                                Nenhum texto favorito
                                            </h3>

                                            <p>
                                                Os textos que você favoritar aparecerão aqui.
                                            </p>

                                            <Link to="/principal">
                                                Realizar uma conversão
                                            </Link>
                                        </div>
                                    ) : (
                                        favoritos.map(
                                            (favorito) => (
                                                <div
                                                    className="historico-favoritos-item"
                                                    key={favorito.id}
                                                >
                                                    <div className="historico-favoritos-item-content">
                                                        <h3>
                                                            {favorito.titulo}
                                                        </h3>

                                                        <span>
                                                            {favorito.texto}
                                                        </span>
                                                    </div>

                                                    <div className="historico-favoritos-item-actions">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleUsarFavorito(
                                                                    favorito
                                                                )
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
                                            )
                                        )
                                    )}
                                </div>
                            </section>
                        )}
                    </>
                )}
            </section>

            <footer className="historico-favoritos-footer">
    <div className="historico-favoritos-footer-main">

        <div className="historico-favoritos-footer-brand">
            <div className="historico-favoritos-footer-logo">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <h3>
                CECODE
            </h3>

            <p>
                Ferramenta para auxílio da aprendizagem do braile.
            </p>
        </div>

        <div className="historico-favoritos-footer-column">
            <h4>
                Navegação
            </h4>

            <Link to="/principal">
                Início
            </Link>

            <Link to="/historico">
                Histórico
            </Link>

            <Link to="/perfil">
                Perfil
            </Link>
        </div>

        <div className="historico-favoritos-footer-column">
            <h4>
                Projeto
            </h4>

            <Link to="/">
                Sobre o CECODE
            </Link>

            <a href="#repositor">
                Repositório
            </a>
        </div>

    </div>

    <div className="historico-favoritos-footer-bottom">
        <span>
            © 2026 CECODE
        </span>

        <span>
            Projeto acadêmico
        </span>
    </div>
</footer>
        </main>
    );
}

export default HistoricoFavoritos;