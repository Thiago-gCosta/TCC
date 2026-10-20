
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { requisicao } from "../servicos/api";
import {
    logout,
    aplicarAcessibilidade
} from "../servicos/auth";

import "../estilos/perfil.css";

function Perfil() {
    const navigate = useNavigate();

    const [usuario, setUsuario] = useState(null);
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(true);

    const [tema, setTema] = useState("SISTEMA");
    const [velocidadeLeitura, setVelocidadeLeitura] = useState(1000);

    const [salvando, setSalvando] = useState(false);
    const [mensagem, setMensagem] = useState("");

    useEffect(() => {
        async function carregarPerfil() {
            try {
                const dados = await requisicao("/usuarios/me");

                setUsuario(dados);

                const perfilSalvo = dados.configuracao?.tema;

                setTema(
                    ["SISTEMA", "PARCIAL", "AUXILIAR"].includes(perfilSalvo)
                        ? perfilSalvo
                        : "SISTEMA"
                );

                setVelocidadeLeitura(
                    dados.configuracao?.velocidadeLeitura ?? 1000
                );
            } catch (error) {
                setErro(error.message);
            } finally {
                setCarregando(false);
            }
        }

        carregarPerfil();
    }, []);

    function handleLogout() {
        logout();
        navigate("/login");
    }

    function formatarData(data) {
        if (!data) {
            return "Não informado";
        }

        return new Date(data).toLocaleString("pt-BR");
    }

    function formatarTipoUsuario(tipo) {
        const tipos = {
            COMPLETA: "Completa",
            PARCIAL: "Parcial",
            AUXILIAR: "Auxiliar",
            NONE: "Não definido"
        };

        return tipos[tipo] || tipo;
    }

    async function salvarConfiguracoes() {
        const velocidade = Number(velocidadeLeitura);

        if (
            !Number.isInteger(velocidade) ||
            velocidade < 100 ||
            velocidade > 5000
        ) {
            setErro(
                "A velocidade deve ser um número inteiro entre 100 e 5000 ms."
            );
            setMensagem("");
            return;
        }

        setSalvando(true);
        setMensagem("");
        setErro("");

        try {
            const resultado = await requisicao(
                "/usuarios/configuracao",
                {
                    method: "PUT",
                    body: JSON.stringify({
                        tema,
                        velocidadeLeitura: velocidade
                    })
                }
            );

            const configuracaoSalva = resultado.configuracao;

            setUsuario((usuarioAtual) => ({
                ...usuarioAtual,
                configuracao: configuracaoSalva
            }));

            setTema(configuracaoSalva.tema);
            setVelocidadeLeitura(
                configuracaoSalva.velocidadeLeitura
            );

            localStorage.setItem(
                "perfilVisao",
                configuracaoSalva.tema
            );

            aplicarAcessibilidade(configuracaoSalva.tema);

            setMensagem("Configurações atualizadas com sucesso.");
        } catch (error) {
            setErro(error.message);
        } finally {
            setSalvando(false);
        }
    }

    return (
        <main className="perfil-page">
            <header className="perfil-navbar">
                <Link
                    to="/principal"
                    className="perfil-logo"
                    aria-label="CECODE"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </Link>

                <nav className="perfil-nav">
                    <Link to="/principal">
                        Início
                    </Link>

                    <Link to="/historico">
                        Histórico
                    </Link>

                    <Link to="/perfil" className="active">
                        Perfil
                    </Link>
                </nav>

                <div className="perfil-actions">
                    <button
                        type="button"
                        className="perfil-logout"
                        onClick={handleLogout}
                    >
                        Sair
                    </button>

                    <Link to="/perfil" className="perfil-menu">
                        Minha conta
                    </Link>
                </div>
            </header>

            <section className="perfil-content">
                <div className="perfil-brand">
                    <h1>MEU PERFIL</h1>
                    <p>Consulte seus dados e configurações.</p>
                </div>

                {carregando ? (
                    <section className="perfil-card">
                        <div className="perfil-empty">
                            <h3>Carregando...</h3>
                        </div>
                    </section>
                ) : erro && !usuario ? (
                    <section className="perfil-card">
                        <div className="perfil-empty">
                            <h3>
                                Não foi possível carregar o perfil.
                            </h3>
                            <p>{erro}</p>
                        </div>
                    </section>
                ) : usuario ? (
                    <>
                        <section className="perfil-card">
                            <div className="perfil-card-header">
                                <div>
                                    <span className="perfil-label">
                                        DADOS DA CONTA
                                    </span>
                                    <h2>Informações pessoais</h2>
                                </div>
                            </div>

                            <div className="perfil-info">
                                <div className="perfil-info-item">
                                    <span>Nome</span>
                                    <strong>{usuario.nome}</strong>
                                </div>

                                <div className="perfil-info-item">
                                    <span>E-mail</span>
                                    <strong>{usuario.email}</strong>
                                </div>

                                <div className="perfil-info-item">
                                    <span>Tipo de usuário (cadastro)</span>
                                    <strong>
                                        {formatarTipoUsuario(
                                            usuario.tipoUsuario
                                        )}
                                    </strong>
                                </div>

                                <div className="perfil-info-item">
                                    <span>Data de cadastro</span>
                                    <strong>
                                        {formatarData(usuario.dataCadastro)}
                                    </strong>
                                </div>

                                <div className="perfil-info-item">
                                    <span>Último acesso</span>
                                    <strong>
                                        {formatarData(usuario.ultimoAcesso)}
                                    </strong>
                                </div>
                            </div>
                        </section>

                        <section className="perfil-card">
                            <div className="perfil-card-header">
                                <div>
                                    <span className="perfil-label">
                                        CONFIGURAÇÕES
                                    </span>
                                    <h2>Preferências</h2>
                                </div>
                            </div>

                            <div className="perfil-configuracoes">
                                <div className="perfil-config-item">
                                    <div>
                                        <h3>Perfil de visão</h3>
                                        <p>
                                            Escolha o perfil visual utilizado
                                            pela interface.
                                        </p>
                                    </div>

                                    <select
                                        value={tema}
                                        onChange={(event) => {
                                            setTema(event.target.value);
                                            setMensagem("");
                                            setErro("");
                                        }}
                                        className="perfil-config-select"
                                        aria-label="Perfil de visão"
                                    >
                                        <option value="SISTEMA">
                                            Visão completa
                                        </option>
                                        <option value="PARCIAL">
                                            Visão parcial
                                        </option>
                                        <option value="AUXILIAR">
                                            Visão auxiliar
                                        </option>
                                    </select>
                                </div>

                                <div className="perfil-config-item">
                                    <div>
                                        <h3>Velocidade de leitura</h3>
                                        <p>
                                            Tempo utilizado entre as células
                                            do braile.
                                        </p>
                                    </div>

                                    <div className="perfil-config-input-wrapper">
                                        <input
                                            type="number"
                                            min="100"
                                            max="5000"
                                            step="100"
                                            value={velocidadeLeitura}
                                            onChange={(event) => {
                                                setVelocidadeLeitura(
                                                    event.target.value
                                                );
                                                setMensagem("");
                                                setErro("");
                                            }}
                                            className="perfil-config-input"
                                            aria-label="Velocidade de leitura em milissegundos"
                                        />
                                        <span>ms</span>
                                    </div>
                                </div>
                            </div>

                            <div className="perfil-config-acoes">
                                <button
                                    type="button"
                                    className="perfil-salvar"
                                    onClick={salvarConfiguracoes}
                                    disabled={salvando}
                                >
                                    {salvando
                                        ? "Salvando..."
                                        : "Salvar alterações"}
                                </button>

                                {mensagem && (
                                    <p className="perfil-mensagem sucesso">
                                        {mensagem}
                                    </p>
                                )}

                                {erro && (
                                    <p className="perfil-mensagem erro">
                                        {erro}
                                    </p>
                                )}
                            </div>
                        </section>
                    </>
                ) : null}
            </section>

            <footer className="perfil-footer">
                <div className="perfil-footer-main">
                    <div className="perfil-footer-brand">
                        <div className="perfil-footer-logo">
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

                    <div className="perfil-footer-column">
                        <h4>Navegação</h4>
                        <Link to="/principal">Início</Link>
                        <Link to="/historico">Histórico</Link>
                        <Link to="/perfil">Perfil</Link>
                    </div>

                    <div className="perfil-footer-column">
                        <h4>Projeto</h4>
                        <Link to="/">Sobre o CECODE</Link>
                        <a href="#repositor">Repositório</a>
                    </div>
                </div>

                <div className="perfil-footer-bottom">
                    <span>© 2026 CECODE</span>
                    <span>Projeto acadêmico</span>
                </div>
            </footer>
        </main>
    );
}

export default Perfil;
