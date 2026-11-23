import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { aplicarAcessibilidade } from "../servicos/auth";
import "../estilos/repositorio.css";

const conteudos = {
  Estrutura: {
    titulo: "Estrutura",
    descricao:
      "Informações sobre a estrutura física do dispositivo e os arquivos necessários para sua reprodução.",
    imagem: "",
    descricaoImagem: "Estrutura física do dispositivo CECODE",
    itens: [
      {
        titulo: "Modelagem e montagem",
        texto:
          "Esta seção pode reunir os modelos tridimensionais, as medidas e as orientações para montagem do dispositivo.",
        imagem: "imagens/Montagem Desenho Montagem.jpg",
        descricaoImagem: "Modelo tridimensional do dispositivo",
      },
    ],
  },
  Código: {
    titulo: "Código",
    descricao:
      "Organização dos códigos utilizados no funcionamento do CECODE.",
    imagem: "",
    descricaoImagem: "Código do projeto CECODE",
    itens: [
      {
        titulo: "Firmware e software",
        texto:
          "Reúna aqui os arquivos de programação e as instruções necessárias para configurar e executar o projeto.",
        imagem: "",
        descricaoImagem: "Código-fonte do projeto",
      },
    ],
  },
  Sobre: {
    titulo: "Sobre",
    descricao:
      "Conheça a proposta do CECODE e os objetivos que orientam seu desenvolvimento.",
    imagem: "",
    descricaoImagem: "Projeto CECODE",
    itens: [
      {
        titulo: "Objetivo do projeto",
        texto:
          "O CECODE busca oferecer uma alternativa de apoio à aprendizagem do braile por meio de recursos de hardware e software.",
        imagem: "",
        descricaoImagem: "Dispositivo desenvolvido para o projeto",
      },
    ],
  },
  Recursos: {
    titulo: "Recursos",
    descricao:
      "Materiais de apoio para compreender, utilizar e reproduzir o projeto.",
    imagem: "",
    descricaoImagem: "Recursos de apoio do CECODE",
    itens: [
      {
        titulo: "Materiais de apoio",
        texto:
          "Esta seção pode reunir manuais, orientações de uso e outros documentos relacionados ao projeto.",
        imagem: "",
        descricaoImagem: "Documentação do projeto",
      },
    ],
  },
  Elétrica: {
    titulo: "Elétrica",
    descricao:
      "Informações sobre os componentes eletrônicos e as conexões utilizadas no dispositivo.",
    imagem: "",
    descricaoImagem: "Circuito eletrônico do CECODE",
    itens: [
      {
        titulo: "Circuito e componentes",
        texto:
          "Reúna aqui o esquema elétrico, a relação de componentes e as orientações para montagem do circuito.",
        imagem: "",
        descricaoImagem: "Esquema elétrico do dispositivo",
      },
    ],
  },
};

const secoes = [
  "Estrutura",
  "Código",
  "Sobre",
  "Recursos",
  "Elétrica",
];

function LogoCECODE() {
  return (
    <span className="repositorio-logo" aria-label="CECODE" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

function Rodape() {
  return (
    <footer className="principal-footer">
      <div className="principal-footer-main">
        <div className="principal-footer-brand">
          <div className="principal-footer-logo" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <h3>CECODE</h3>
          <p>Ferramenta para auxílio da aprendizagem do braile.</p>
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
          <Link to="/repositorio">Repositório</Link>
        </div>
      </div>

      <div className="principal-footer-bottom">
        <span>© 2026 CECODE</span>
        <span>Projeto acadêmico</span>
      </div>
    </footer>
  );
}

function BlocoConteudo({ item, indice }) {
  const imagemPrimeiro = indice % 2 === 0;

  return (
    <article
      className={`repositorio-bloco ${imagemPrimeiro ? "repositorio-bloco-imagem-primeiro" : ""
        }`}
    >
      <div className="repositorio-bloco-azul">
        {imagemPrimeiro ? (
          item.imagem ? (
            <img src={item.imagem} alt={item.descricaoImagem} />
          ) : (
            <div className="repositorio-imagem-vazia">
              Imagem do projeto
            </div>
          )
        ) : (
          <>
            <h3>{item.titulo}</h3>
            <p>{item.texto}</p>
          </>
        )}
      </div>

      <div className="repositorio-bloco-cinza">
        {imagemPrimeiro ? (
          <>
            <h3>{item.titulo}</h3>
            <p>{item.texto}</p>
          </>
        ) : item.imagem ? (
          <img src={item.imagem} alt={item.descricaoImagem} />
        ) : (
          <div className="repositorio-imagem-vazia">
            Imagem do projeto
          </div>
        )}
      </div>
    </article>
  );
}

export default function Repositorio() {
  const [secaoAtiva, setSecaoAtiva] = useState("Sobre");
  const [tema, setTema] = useState("COMPLETA"); // Mudar de SISTEMA para COMPLETA

  useEffect(() => {
    const temaSalvo = localStorage.getItem("perfilVisao") || "COMPLETA"; // Mudar aqui também
    setTema(temaSalvo);
    aplicarAcessibilidade(temaSalvo);
  }, []);

  function handleMudarTema(novoTema) {
    setTema(novoTema);
    localStorage.setItem("perfilVisao", novoTema);
    aplicarAcessibilidade(novoTema);
  }

  const conteudo = conteudos[secaoAtiva];

  return (
    <div className="repositorio-page">
      <header className="principal-navbar repositorio-navbar">
        <Link
          to="/"
          className="principal-logo"
          aria-label="CECODE — Início"
        >
          <div aria-hidden="true" style={{ display: "contents" }}>
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </Link>

        <nav className="repositorio-nav" role="tablist" aria-label="Navegação do repositório">
          {secoes.map((secao) => (
            <button
              key={secao}
              type="button"
              role="tab"
              aria-selected={secaoAtiva === secao}
              className={secaoAtiva === secao ? "ativo" : ""}
              onClick={() => setSecaoAtiva(secao)}
            >
              {secao}
            </button>
          ))}
        </nav>

        <div className="principal-actions repositorio-actions" style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {/* Seletor de acessibilidade acessível sem login */}
          <select
            value={tema}
            onChange={(e) => handleMudarTema(e.target.value)}
            className="perfil-config-select"
            aria-label="Perfil de visão da interface"
          >
            <option value="COMPLETA">Visão completa</option>
            <option value="PARCIAL">Visão parcial</option>
            <option value="AUXILIAR">Visão auxiliar</option>
          </select>

          <Link to="/login" className="principal-logout">
            Login
          </Link>
        </div>
      </header>

      <main className="repositorio-conteudo" aria-live="polite">
        <section className="repositorio-apresentacao">
          <div className="repositorio-apresentacao-azul">
            <h1>{conteudo.titulo}</h1>
            <p>{conteudo.descricao}</p>
          </div>

          <div className="repositorio-apresentacao-cinza">
            {conteudo.imagem ? (
              <img
                src={conteudo.imagem}
                alt={conteudo.descricaoImagem}
              />
            ) : (
              <div className="repositorio-imagem-vazia">
                Imagem do projeto
              </div>
            )}
          </div>
        </section>

        <section
          className="repositorio-detalhes"
          aria-label={`Conteúdo: ${secaoAtiva}`}
        >
          {conteudo.itens.map((item, indice) => (
            <BlocoConteudo
              key={`${secaoAtiva}-${item.titulo}`}
              item={item}
              indice={indice}
            />
          ))}
        </section>
      </main>

      <Rodape />
    </div>
  );
}