import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { aplicarAcessibilidade } from "../servicos/auth";
import "../estilos/repositorio.css";

const secoes = [
  { id: "Sobre", rotulo: "Sobre" },
  { id: "Estrutura", rotulo: "Estrutura" },
  { id: "Elétrica", rotulo: "Elétrica" },
  { id: "Código", rotulo: "Código" },
  { id: "Recursos", rotulo: "Recursos" },
];

const conteudos = {
  Sobre: {
    etapa: "Etapa 1 de 5",
    titulo: "Conheça o CECODE e planeje a montagem",
    descricao:
      "Antes de iniciar a impressão 3D e a soldagem dos componentes, entenda a arquitetura aberta do dispositivo, as normas táteis exigidas para leitura em braile e a ordem recomendada de reprodução.",
    imagem: "public/imagens/Imagem1.png",
    descricaoImagem:
      "Fotografia do dispositivo físico CECODE finalizado em PLA azul e preto ao lado da interface web exibida em computador.",
    itens: [
      {
        passo: "Passo 01",
        titulo: "Acesse o repositório aberto e verifique o escopo",
        texto:
          "Fundamentado na Lei Brasileira de Inclusão (Lei nº 13.146/2015), o CECODE é distribuído em modelo open source para reduzir a barreira de custo: enquanto linhas braile comerciais variam entre R$ 15.000,00 e R$ 30.000,00, o protótipo tem custo médio estimado de R$ 211,78 em componentes (considerando impressão 3D e PCB sob demanda).",
        imagem: "public/imagens/Imagem2.jpg",
        descricaoImagem:
          "Tabela visual do alfabeto braile completo de A a Z, números e pontuações, acompanhada de placa de sinalização tátil em relevo.",
        arquivos: [
          {
            arquivo: "Repositório GitHub (TCC)",
            url: "https://github.com/Thiago-gCosta/TCC",
            externo: true,
            detalhe: "Código completo, esquemas e atualizações",
            ariaLabel:
              "Abrir repositório completo do projeto CECODE no GitHub em nova aba",
          },
        ],
      },
      {
        passo: "Passo 02",
        titulo: "Respeite rigorosamente as normas táteis do Braile",
        texto:
          "Cada célula braile possui seis pontos em três linhas e duas colunas (63 combinações). Durante a impressão e o acabamento, confira se as medidas atendem às Normas Técnicas do MEC e à ABNT NBR 9050:2020: espaçamento de 2,7 mm entre pontos, diâmetro de 1,2 a 2,0 mm e altura de relevo entre 0,6 e 0,8 mm.",
        imagem: "public/imagens/Imagem3.jpeg",
        descricaoImagem:
          "Diagrama técnico das medidas padronizadas da célula braile segundo a ABNT NBR 9050:2020.",
      },
      {
        passo: "Passo 03",
        titulo: "Siga a sequência recomendada de construção",
        texto:
          "Para evitar retrabalho, execute a reprodução na ordem das abas deste guia: primeiro imprima e valide o encaixe das peças 3D (Etapa 2), depois monte a placa eletrônica e teste os solenoides (Etapa 3), grave o firmware e suba a plataforma web (Etapa 4) e, por fim, calibre os modos de leitura (Etapa 5).",
        imagem: "public/imagens/Imagem4.jpg",
        descricaoImagem:
          "Fluxograma visual resumindo as etapas de impressão 3D, montagem elétrica, gravação do ESP32 e uso na plataforma web.",
      },
    ],
  },
  Estrutura: {
    etapa: "Etapa 2 de 5",
    titulo: "Impressão 3D e montagem mecânica",
    descricao:
      "Baixe os modelos modelados no Autodesk Fusion, realize o fatiamento no Creality Print para filamento PLA e monte o conjunto físico com encaixe calibrado para os seis atuadores.",
    imagem: "public/imagens/Imagem5.jpg",
    descricaoImagem:
      "Renderização tridimensional em vista explodida mostrando a tampa superior branca, a caixa azul, os solenoides e a placa eletrônica interna.",
    itens: [
      {
        passo: "Passo 01",
        titulo: "Imprima a caixa principal e a tampa da célula braile",
        texto:
          "Comece fatiando e imprimindo a estrutura externa em PLA (11 cm de largura, 16 cm de comprimento e 5,5 cm de altura). Após a impressão, remova eventuais rebarbas dos seis furos superiores da tampa para garantir o deslizamento suave dos pinos táteis.",
        imagem: "public/imagens/Imagem6.jpg",
        descricaoImagem:
          "Desenho técnico cotado da tampa superior com dimensões externas de 160 mm por 110 mm e furos centrais de 1,2 mm de diâmetro.",
        arquivos: [
          {
            arquivo: "Inferior.stl",
            url: "/arquivos/Inferior.stl",
            detalhe: "Caixa principal com alojamentos internos",
            ariaLabel:
              "Baixar arquivo modelo 3D Inferior ponto STL — Caixa principal da estrutura física",
          },
          {
            arquivo: "Superior.stl",
            url: "/arquivos/Superior.stl",
            detalhe: "Tampa superior com os 6 furos da célula braile",
            ariaLabel:
              "Baixar arquivo modelo 3D Superior ponto STL — Tampa superior com os 6 furos da célula braile",
          },
        ],
      },
      {
        passo: "Passo 02",
        titulo: "Imprima e posicione as hastes de transmissão",
        texto:
          "Como os seis micro eletroímãs solenoides (DC 9V, curso de 4 mm) ocupam mais área do que uma célula braile padrão, utilize os conectores retos para os solenoides centrais e os conectores angulados para os solenoides das extremidades, conduzindo cada movimento diretamente ao seu furo.",
        imagem: "public/imagens/Imagem7.jpeg",
        descricaoImagem:
          "Fotografia interna do protótipo mostrando os seis solenoides alojados nos suportes azuis e o conector preto conduzindo o pino até o centro.",
        arquivos: [
          {
            arquivo: "Conector.stl",
            url: "/arquivos/Conector.stl",
            detalhe: "Haste reta para os solenoides centrais",
            ariaLabel:
              "Baixar arquivo modelo 3D Conector ponto STL — Haste de transmissão reta dos solenoides",
          },
          {
            arquivo: "Conector_Angulado_Esquerdo.stl",
            url: "/arquivos/Conector_Angulado_Esquerdo.stl",
            detalhe: "Haste angulada para o solenoide da extremidade esquerda",
            ariaLabel:
              "Baixar arquivo modelo 3D Conector Angulado Esquerdo ponto STL — Haste angulada para solenoide extremo esquerdo",
          },
          {
            arquivo: "Conector_Angulado_Direito.stl",
            url: "/arquivos/Conector_Angulado_Direito.stl",
            detalhe: "Haste angulada para o solenoide da extremidade direita",
            ariaLabel:
              "Baixar arquivo modelo 3D Conector Angulado Direito ponto STL — Haste angulada para solenoide extremo direito",
          },
        ],
      },
      {
        passo: "Passo 03",
        titulo: "Imprima os botões táteis e teste o encaixe a seco",
        texto:
          "Imprima as três capas numeradas que se encaixam sobre as chaves push-button frontais de 8x8 mm. Antes de avançar para a parte elétrica, encaixe tampa, conectores e botões sem colar nada para validar o curso livre de todas as peças móveis.",
        imagem: "public/imagens/Imagem8.jpeg",
        descricaoImagem:
          "Fotografia em close da lateral azul do dispositivo destacando os três botões com relevo tátil.",
        arquivos: [
          {
            arquivo: "Botoes.stl",
            url: "/arquivos/Botoes.stl",
            detalhe: "Capas táteis para as 3 chaves frontais",
            ariaLabel:
              "Baixar arquivo modelo 3D Botões ponto STL — Capas táteis numeradas para os botões frontais",
          },
        ],
      },
    ],
  },
  Elétrica: {
    etapa: "Etapa 3 de 5",
    titulo: "Eletrônica, placa PCB e ligação dos solenoides",
    descricao:
      "Separe os componentes da lista de materiais, confeccione a placa de circuito impresso e monte o estágio de potência 9V/5V responsável por acionar os seis solenoides com segurança.",
    imagem: "public/imagens/Imagem9.png",
    descricaoImagem:
      "Diagrama esquemático elétrico completo elaborado no KiCad 10.0 com ESP32, driver ULN2803A, regulador MP1584 e conectores dos solenoides.",
    itens: [
      {
        passo: "Passo 01",
        titulo: "Adquira e confira todos os componentes eletrônicos",
        texto:
          "Baixe a planilha BOM abaixo ou consulte a Tabela 1 ao final desta etapa. Verifique especialmente se os seis solenoides são lineares push-pull DC 9V com curso de 4 mm e se a fonte externa fornece 9V e 2A constantes.",
        imagem: "public/imagens/Imagem10.jpg",
        descricaoImagem:
          "Fotografia de bancada com os componentes eletrônicos organizados antes da soldagem.",
        arquivos: [
          {
            arquivo: "Tabela.xlsx",
            url: "/arquivos/Tabela.xlsx",
            detalhe: "Planilha completa de materiais (BOM) e custos",
            ariaLabel:
              "Baixar planilha Tabela ponto XLSX — Lista completa de componentes eletrônicos e custos",
          },
        ],
      },
      {
        passo: "Passo 02",
        titulo: "Monte a placa PCB e regule a alimentação dual (9V / 5V)",
        texto:
          "Extraia o pacote do KiCad para fabricar ou corroer a placa fenolite 7x10 cm. Solde a entrada 9V (com capacitor de filtro 1000 µF / 25V) e ajuste o conversor Step Down MP1584 para exatamente 5V estabilizados (com capacitores de 470 µF e 100 nF) antes de encaixar o ESP-WROOM-32.",
        imagem: "public/imagens/Imagem11.png",
        descricaoImagem:
          "Vista superior interna do gabinete com a placa soldada, capacitores eletrolíticos, ESP32 e fiação organizada.",
        arquivos: [
          {
            arquivo: "Eletrica.zip",
            url: "/arquivos/Eletrica.zip",
            detalhe: "Esquemático KiCad, layout da placa PCB e Gerbers",
            ariaLabel:
              "Baixar arquivo compactado Elétrica ponto ZIP — Projeto completo de circuito e placa PCB no KiCad",
          },
        ],
      },
      {
        passo: "Passo 03",
        titulo: "Conecte o driver ULN2803A, solenoides e botões físicos",
        texto:
          "Como as portas GPIO do ESP32 operam em 3,3V, o CI Darlington ULN2803A faz o chaveamento dos 9V de cada bobina. Conecte os seis solenoides e as três chaves push-button (repetir palavra, avançar e retroceder caractere) usando os bornes 2EDGK de 2 vias e o conector Jack P4 DC-005.",
        imagem: "public/imagens/Imagem12.png",
        descricaoImagem:
          "Detalhe das ligações nos bornes 2EDGK ligando a placa eletrônica aos solenoides e aos botões laterais.",
      },
    ],
    tabela: {
      titulo: "Tabela 1: Lista de Materiais e Custos Estimados",
      rodape:
        "Custo total com equipamentos próprios: R$ 2.466,28 | Custo médio de produção (desconsiderando impressora 3D, ferro de solda e insumos extras via impressão/PCB sob demanda): R$ 211,78.",
      colunas: [
        "Componente / Material",
        "Qtd.",
        "Unidade",
        "Tipo",
        "Preço Médio",
      ],
      linhas: [
        [
          "Micro eletroímãs solenoide linear push-pull DC 9V (curso 4 mm)",
          "6",
          "Unidade",
          "Eletrônica",
          "R$ 76,98",
        ],
        [
          "ESP32 ESP-WROOM-32 DEVKit V1",
          "1",
          "Unidade",
          "Eletrônica",
          "R$ 50,00",
        ],
        [
          "Módulo Conversor de Tensão Step Down MP1584 (1,8 a 26,5V)",
          "1",
          "Unidade",
          "Eletrônica",
          "R$ 18,00",
        ],
        [
          "Darlington 8 canais ULN2803 - Driver DIP-18",
          "1",
          "Unidade",
          "Eletrônica",
          "R$ 2,00",
        ],
        [
          "Capacitor Cerâmico Disco 100nF - 100K - 50V (104)",
          "1",
          "Unidade",
          "Eletrônica",
          "R$ 0,30",
        ],
        [
          "Capacitor Eletrolítico 1.000µF / 25V 105°C Epcos",
          "1",
          "Unidade",
          "Eletrônica",
          "R$ 3,20",
        ],
        [
          "Capacitor Eletrolítico 470µF / 16V 85°C Epcos",
          "1",
          "Unidade",
          "Eletrônica",
          "R$ 1,50",
        ],
        [
          "Chave Push Button sem Trava 6 Pinos 8x8 mm",
          "3",
          "Unidade",
          "Eletrônica",
          "R$ 3,00",
        ],
        [
          "Conector Jack P4 Fêmea DC-005 (J4 2,1 mm)",
          "1",
          "Unidade",
          "Eletrônica",
          "R$ 1,80",
        ],
        [
          "Borne 2EDGK Fêmea 5,08 mm - 2 Vias",
          "9",
          "Unidade",
          "Eletrônica",
          "R$ 27,00",
        ],
        [
          "Fonte de Alimentação 9V 2A",
          "1",
          "Unidade",
          "Eletrônica",
          "R$ 28,00",
        ],
        [
          "PCB Placa Fenolite Cobreada 7x10 cm Face Simples",
          "1",
          "Unidade",
          "Estrutura",
          "R$ 4,50",
        ],
        ["Estanho para solda", "0,5", "Kg", "Estrutura", "R$ 95,00"],
        ["Ferro de solda", "1", "Unidade", "Estrutura", "R$ 45,00"],
        ["Impressora 3D", "1", "Unidade", "Estrutura", "R$ 2.000,00"],
        [
          "Filamento PLA para impressão",
          "1",
          "Kg",
          "Estrutura",
          "R$ 110,00",
        ],
      ],
    },
  },
  Código: {
    etapa: "Etapa 4 de 5",
    titulo: "Gravação do firmware e configuração do software",
    descricao:
      "Grave o código C++ no microcontrolador ESP32, configure o banco de dados MySQL com Prisma ORM e conecte a plataforma web React via WebSocket para tradução em tempo real.",
    imagem: "",
    descricaoImagem: "",
    itens: [
      {
        passo: "Passo 01",
        titulo: "Compile e grave o firmware no ESP-WROOM-32",
        texto:
          "Abra o arquivo abaixo na Arduino IDE, selecione a placa ESP32 Dev Module e faça o upload via cabo USB. O firmware já inclui o controle dos GPIOs, o portal cativo WiFiManager para configurar a rede sem alterar o código e o cliente WebSocket.",
        imagem: "public/imagens/Imagem14.png",
        descricaoImagem:
          "Tela da Arduino IDE exibindo o código ESPCode.ino compilado e enviado com sucesso para o ESP32.",
        arquivos: [
          {
            arquivo: "ESPCode.ino",
            url: "/arquivos/ESPCode.ino",
            detalhe: "Firmware C++ completo para Arduino IDE",
            ariaLabel:
              "Baixar código-fonte ESPCode ponto INO — Firmware em C++ para o microcontrolador ESP32",
          },
        ],
      },
      {
        passo: "Passo 02",
        titulo: "Suba o banco MySQL e o servidor Back-end Node.js",
        texto:
          "Clone o repositório oficial no GitHub, configure as variáveis de ambiente e execute as migrations do Prisma ORM para criar as tabelas Usuario, Configuracao, Historico e Favorito (com chaves UUID e exclusão em cascata). A API gerencia autenticação JWT, hash bcrypt e validação de entrada com Zod.",
        imagem: "public/imagens/Imagem15.jpeg",
        descricaoImagem:
          "Diagrama Entidade-Relacionamento do banco de dados MySQL com as tabelas Usuario, Configuracao, Historico e Favorito.",
        arquivos: [
          {
            arquivo: "Código Completo no GitHub",
            url: "https://github.com/Thiago-gCosta/TCC",
            externo: true,
            detalhe: "Front-end React, Back-end Node.js e schema Prisma",
            ariaLabel:
              "Acessar código-fonte completo do software no GitHub em nova aba",
          },
        ],
      },
      {
        passo: "Passo 03",
        titulo: "Inicie o Front-end React e valide o túnel WebSocket",
        texto:
          "Com o servidor e a interface SPA em execução (React Router e Axios), conecte o ESP32 à rede Wi-Fi e envie uma frase de teste (até 255 caracteres). O servidor gera a matriz de acionamento (dadosESP) em JSON e transmite via WebSocket diretamente para os seis solenoides.",
        imagem: "",
        descricaoImagem: "",
      },
    ],
  },
  Recursos: {
    etapa: "Etapa 5 de 5",
    titulo: "Operação, acessibilidade e ferramentas de apoio",
    descricao:
      "Com hardware e software integrados, ajuste os modos de leitura tátil, personalize os perfis de contraste conforme a ABNT NBR 17225 e consulte a lista de ferramentas utilizadas.",
    imagem: "",
    descricaoImagem: "",
    itens: [
      {
        passo: "Passo 01",
        titulo: "Configure o modo de leitura Manual ou Automático",
        texto:
          "No modo Manual, o estudante avança, retrocede ou repete palavras pelos três botões físicos (com desligamento automático das bobinas após 60 segundos de inatividade para proteção térmica). No modo Automático, os caracteres alternam sozinhos em intervalos configuráveis de 500 ms a 5000 ms.",
        imagem: "",
        descricaoImagem: "",
      },
      {
        passo: "Passo 02",
        titulo: "Personalize a acessibilidade e utilize Histórico e Favoritos",
        texto:
          "A plataforma é responsiva para computadores, tablets e smartphones, oferecendo três perfis visuais (Visão Completa, Visão Parcial em alto contraste e Visão Auxiliar), além de histórico de traduções e lista de textos favoritos para revisão contínua.",
        imagem: "",
        descricaoImagem: "",
        arquivos: [
          {
            arquivo: "Documentação e Código no GitHub",
            url: "https://github.com/Thiago-gCosta/TCC",
            externo: true,
            detalhe: "Acesse todos os arquivos abertos em um só lugar",
            ariaLabel:
              "Abrir página do projeto CECODE no GitHub em nova aba",
          },
        ],
      },
    ],
    tabela: {
      titulo: "Tabela 2: Softwares e Plataformas de Prototipação",
      rodape:
        "Conjunto de ferramentas utilizado nas etapas de modelagem 3D, engenharia de software, esquemática elétrica e desenvolvimento de firmware.",
      colunas: ["Software / Website", "Função no Projeto"],
      linhas: [
        ["Autodesk Fusion", "Modelagem 3D, simulações e desenhos técnicos"],
        ["Creality Print", "Fatiamento de peças 3D para impressão PLA"],
        ["Figma", "Prototipação visual e estudo de paleta acessível"],
        ["Draw.io", "Modelagem de casos de uso e fluxogramas"],
        ["LucidChart", "Arquitetura do banco de dados relacional"],
        ["GitHub", "Versionamento e repositório aberto (Open Source)"],
        ["Gemini", "Apoio à pesquisa e revisão na engenharia de software"],
        ["KiCad 10.0", "Esquemática elétrica e layout da placa PCB"],
        ["SnapMagic Search", "Extração de modelos e footprints eletrônicos"],
        ["Visual Studio Code", "Desenvolvimento do front-end e back-end"],
        ["Arduino IDE", "Compilação e gravação do firmware C++ no ESP32"],
      ],
    },
  },
};

function IconeGitHub({ tamanho = 16 }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="repositorio-icone-github"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function IconeZoom({ tamanho = 16 }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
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
          <a
            href="https://github.com/Thiago-gCosta/TCC"
            target="_blank"
            rel="noopener noreferrer"
            className="repositorio-link-github"
            aria-label="Código-fonte no GitHub (abre em nova aba)"
          >
            <IconeGitHub tamanho={16} />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      <div className="principal-footer-bottom">
        <span>© 2026 CECODE — IFRS Campus Rio Grande</span>
        <span>Projeto Open Source</span>
      </div>
    </footer>
  );
}

function BlocoImagem({ imagem, descricaoImagem, onAmpliar }) {
  if (!imagem) return null;

  return (
    <button
      type="button"
      className="repositorio-imagem-btn"
      onClick={(e) => onAmpliar(imagem, descricaoImagem, e.currentTarget)}
      aria-label={`Ampliar imagem: ${descricaoImagem}`}
    >
      <img src={imagem} alt="" aria-hidden="true" loading="lazy" />
      <span className="repositorio-imagem-dica" aria-hidden="true">
        <IconeZoom tamanho={15} />
        <span>Ampliar</span>
      </span>
    </button>
  );
}

function ModalImagem({ imagemAmpliada, onFechar }) {
  const botaoFecharRef = useRef(null);

  useEffect(() => {
    if (!imagemAmpliada) return;

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    botaoFecharRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        onFechar();
      } else if (e.key === "Tab") {
        e.preventDefault();
        botaoFecharRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [imagemAmpliada, onFechar]);

  if (!imagemAmpliada) return null;

  return (
    <div
      className="repositorio-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Visualização ampliada da imagem"
      aria-describedby={
        imagemAmpliada.alt ? "repositorio-modal-descricao" : undefined
      }
      onClick={onFechar}
    >
      <div
        className="repositorio-modal-conteudo"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={botaoFecharRef}
          type="button"
          className="repositorio-modal-fechar"
          onClick={onFechar}
          aria-label="Fechar visualização ampliada"
        >
          ✕ Fechar
        </button>

        <figure className="repositorio-modal-figura">
          <img src={imagemAmpliada.src} alt={imagemAmpliada.alt} />
          {imagemAmpliada.alt && (
            <figcaption id="repositorio-modal-descricao">
              {imagemAmpliada.alt}
            </figcaption>
          )}
        </figure>
      </div>
    </div>
  );
}

function ListaArquivosPasso({ arquivos }) {
  if (!arquivos || arquivos.length === 0) return null;

  return (
    <div className="repositorio-passo-arquivos">
      <span className="repositorio-passo-arquivos-titulo">
        Arquivos deste passo
      </span>

      <ul className="repositorio-arquivos-lista">
        {arquivos.map((doc) => (
          <li key={doc.arquivo} className="repositorio-arquivo-item">
            <div className="repositorio-arquivo-texto">
              <strong>{doc.arquivo}</strong>
              <span>{doc.detalhe}</span>
            </div>

            {doc.externo ? (
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="repositorio-arquivo-btn"
                aria-label={doc.ariaLabel}
              >
                <IconeGitHub tamanho={16} />
                <span>Abrir</span>
              </a>
            ) : (
              <a
                href={doc.url}
                download={doc.arquivo}
                className="repositorio-arquivo-btn"
                aria-label={doc.ariaLabel}
              >
                Baixar
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BlocoTextoPasso({ item }) {
  return (
    <>
      <span className="repositorio-passo-badge">{item.passo}</span>
      <h3>{item.titulo}</h3>
      <p>{item.texto}</p>
      <ListaArquivosPasso arquivos={item.arquivos} />
    </>
  );
}

function BlocoConteudo({ item, indice, onAmpliarImagem }) {
  const temImagem = Boolean(item.imagem);
  const imagemPrimeiro = indice % 2 === 0;

  if (!temImagem) {
    return (
      <article className="repositorio-bloco repositorio-bloco-sem-imagem">
        <div
          className={`repositorio-bloco-texto ${
            imagemPrimeiro ? "repositorio-bloco-cinza" : "repositorio-bloco-azul"
          }`}
        >
          <BlocoTextoPasso item={item} />
        </div>
      </article>
    );
  }

  const blocoTexto = (
    <div
      className={`repositorio-bloco-texto ${
        imagemPrimeiro ? "repositorio-bloco-cinza" : "repositorio-bloco-azul"
      }`}
    >
      <BlocoTextoPasso item={item} />
    </div>
  );

  const blocoMidia = (
    <div
      className={`repositorio-bloco-midia ${
        imagemPrimeiro ? "repositorio-bloco-azul" : "repositorio-bloco-cinza"
      }`}
    >
      <BlocoImagem
        imagem={item.imagem}
        descricaoImagem={item.descricaoImagem}
        onAmpliar={onAmpliarImagem}
      />
    </div>
  );

  return (
    <article
      className={`repositorio-bloco ${
        imagemPrimeiro ? "repositorio-bloco-imagem-primeiro" : ""
      }`}
    >
      {imagemPrimeiro ? (
        <>
          {blocoMidia}
          {blocoTexto}
        </>
      ) : (
        <>
          {blocoTexto}
          {blocoMidia}
        </>
      )}
    </article>
  );
}

export default function Repositorio() {
  const [secaoAtiva, setSecaoAtiva] = useState("Sobre");
  const [tema, setTema] = useState("COMPLETA");
  const [imagemAmpliada, setImagemAmpliada] = useState(null);
  const [anuncioTela, setAnuncioTela] = useState("");
  const conteudoPrincipalRef = useRef(null);
  const tituloEtapaRef = useRef(null);
  const botaoOrigemModalRef = useRef(null);
  const tabsRef = useRef([]);

  useEffect(() => {
    const temaSalvo = localStorage.getItem("perfilVisao") || "COMPLETA";
    setTema(temaSalvo);
    aplicarAcessibilidade(temaSalvo);
  }, []);

  function handlePularConteudo(e) {
    e.preventDefault();
    conteudoPrincipalRef.current?.focus();
    conteudoPrincipalRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  function handleMudarTema(novoTema) {
    setTema(novoTema);
    localStorage.setItem("perfilVisao", novoTema);
    aplicarAcessibilidade(novoTema);
    const nomePerfil =
      novoTema === "PARCIAL" ? "Visão parcial em alto contraste" : "Visão completa";
    setAnuncioTela(`Perfil de visão alterado para ${nomePerfil}`);
  }

  function handleTrocarSecao(novoId, moverFocoParaInicio = false) {
    setSecaoAtiva(novoId);
    const proximo = conteudos[novoId];
    setAnuncioTela(`Exibindo ${proximo.etapa}: ${proximo.titulo}`);

    if (moverFocoParaInicio) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      requestAnimationFrame(() => {
        tituloEtapaRef.current?.focus();
      });
    }
  }

  function handleTabKeyDown(e, indice) {
    let proximoIndice = null;

    if (e.key === "ArrowRight") {
      proximoIndice = (indice + 1) % secoes.length;
    } else if (e.key === "ArrowLeft") {
      proximoIndice = (indice - 1 + secoes.length) % secoes.length;
    } else if (e.key === "Home") {
      proximoIndice = 0;
    } else if (e.key === "End") {
      proximoIndice = secoes.length - 1;
    }

    if (proximoIndice !== null) {
      e.preventDefault();
      handleTrocarSecao(secoes[proximoIndice].id);
      tabsRef.current[proximoIndice]?.focus();
    }
  }

  function handleAbrirModal(src, alt, elementoOrigem) {
    botaoOrigemModalRef.current = elementoOrigem;
    setImagemAmpliada({ src, alt });
  }

  function handleFecharModal() {
    setImagemAmpliada(null);
    requestAnimationFrame(() => {
      botaoOrigemModalRef.current?.focus();
    });
  }

  const indiceAtual = secoes.findIndex((s) => s.id === secaoAtiva);
  const etapaAnterior = indiceAtual > 0 ? secoes[indiceAtual - 1] : null;
  const proximaEtapa =
    indiceAtual < secoes.length - 1 ? secoes[indiceAtual + 1] : null;

  const conteudo = conteudos[secaoAtiva];
  const temImagemApresentacao = Boolean(conteudo.imagem);

  return (
    <div className="repositorio-page">
      <a
        href="#conteudo-principal"
        className="repositorio-skip-link"
        onClick={handlePularConteudo}
      >
        Pular para o conteúdo principal
      </a>

      <div className="repositorio-sr-only" aria-live="polite" aria-atomic="true">
        {anuncioTela}
      </div>

      <header className="principal-navbar repositorio-navbar">
        <Link to="/" className="principal-logo" aria-label="CECODE — Início">
          <div aria-hidden="true" style={{ display: "contents" }}>
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </Link>

        <nav
          className="repositorio-nav-wrapper"
          aria-label="Etapas do repositório passo a passo"
        >
          <div
            className="repositorio-nav"
            role="tablist"
            aria-label="Etapas do repositório passo a passo"
          >
            {secoes.map((secao, indice) => {
              const selecionada = secaoAtiva === secao.id;
              return (
                <button
                  key={secao.id}
                  ref={(el) => {
                    tabsRef.current[indice] = el;
                  }}
                  id={`tab-${secao.id}`}
                  type="button"
                  role="tab"
                  tabIndex={selecionada ? 0 : -1}
                  aria-selected={selecionada}
                  aria-controls="conteudo-principal"
                  className={selecionada ? "ativo" : ""}
                  onClick={() => handleTrocarSecao(secao.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, indice)}
                >
                  {secao.rotulo}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="principal-actions repositorio-actions">
          <select
            value={tema}
            onChange={(e) => handleMudarTema(e.target.value)}
            className="perfil-config-select"
            aria-label="Perfil de visão da interface"
          >
            <option value="COMPLETA">Visão completa</option>
            <option value="PARCIAL">Visão parcial</option>
          </select>

          <Link to="/login" className="principal-logout">
            Login
          </Link>
        </div>
      </header>

      <main
        ref={conteudoPrincipalRef}
        id="conteudo-principal"
        className="repositorio-conteudo"
        role="tabpanel"
        aria-labelledby={`tab-${secaoAtiva}`}
        tabIndex={-1}
      >
        <section
          className={`repositorio-apresentacao ${
            !temImagemApresentacao ? "repositorio-apresentacao-sem-imagem" : ""
          }`}
        >
          <div className="repositorio-apresentacao-azul">
            <span className="repositorio-etapa-tag">{conteudo.etapa}</span>
            <h1 ref={tituloEtapaRef} tabIndex={-1}>
              {conteudo.titulo}
            </h1>
            <p>{conteudo.descricao}</p>
          </div>

          {temImagemApresentacao && (
            <div className="repositorio-apresentacao-cinza repositorio-bloco-midia">
              <BlocoImagem
                imagem={conteudo.imagem}
                descricaoImagem={conteudo.descricaoImagem}
                onAmpliar={handleAbrirModal}
              />
            </div>
          )}
        </section>

        <section
          className="repositorio-detalhes"
          aria-label={`Passos da etapa: ${secaoAtiva}`}
        >
          {conteudo.itens.map((item, indice) => (
            <BlocoConteudo
              key={`${secaoAtiva}-${item.passo}`}
              item={item}
              indice={indice}
              onAmpliarImagem={handleAbrirModal}
            />
          ))}
        </section>

        {conteudo.tabela && (
          <section
            className="repositorio-tabela-secao"
            aria-label={conteudo.tabela.titulo}
          >
            <h2>{conteudo.tabela.titulo}</h2>
            <p className="repositorio-tabela-dica-mobile">
              Deslize lateralmente para visualizar todas as colunas.
            </p>
            <div
              className="repositorio-tabela-wrapper"
              tabIndex={0}
              role="region"
              aria-label={`Tabela rolável: ${conteudo.tabela.titulo}`}
            >
              <table className="repositorio-tabela">
                <thead>
                  <tr>
                    {conteudo.tabela.colunas.map((col) => (
                      <th key={col} scope="col">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {conteudo.tabela.linhas.map((linha, idx) => (
                    <tr key={idx}>
                      {linha.map((celula, cIdx) => (
                        <td key={cIdx}>{celula}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {conteudo.tabela.rodape && (
              <p className="repositorio-tabela-rodape">
                {conteudo.tabela.rodape}
              </p>
            )}
          </section>
        )}

        <nav
          className="repositorio-navegacao-etapas"
          aria-label="Navegação sequencial entre etapas"
        >
          {etapaAnterior ? (
            <button
              type="button"
              className="repositorio-nav-etapa-btn anterior"
              onClick={() => handleTrocarSecao(etapaAnterior.id, true)}
            >
              <span>Etapa anterior</span>
              <strong>← {etapaAnterior.rotulo}</strong>
            </button>
          ) : (
            <div className="repositorio-nav-espacador" aria-hidden="true" />
          )}

          {proximaEtapa ? (
            <button
              type="button"
              className="repositorio-nav-etapa-btn proxima"
              onClick={() => handleTrocarSecao(proximaEtapa.id, true)}
            >
              <span>Próxima etapa</span>
              <strong>{proximaEtapa.rotulo} →</strong>
            </button>
          ) : (
            <button
              type="button"
              className="repositorio-nav-etapa-btn proxima"
              onClick={() => handleTrocarSecao(secoes[0].id, true)}
            >
              <span>Guia concluído</span>
              <strong>Voltar à {secoes[0].rotulo}</strong>
            </button>
          )}
        </nav>
      </main>

      <Rodape />

      <ModalImagem
        imagemAmpliada={imagemAmpliada}
        onFechar={handleFecharModal}
      />
    </div>
  );
}