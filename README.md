# CECODE

Mecanismo robótico acessível de tradução para o braile com plataforma auxiliadora na aprendizagem da linguagem. A aplicação converte palavras e frases digitadas na interface web para o padrão da Grafia Braille da Língua Portuguesa e envia os comandos via rede local para um ESP32, que aciona uma célula braile física composta por seis micro eletroímãs solenoides.

## Como funciona

1. **Interface Web (React + Vite):** o usuário faz login, digita o texto desejado (ou seleciona frases favoritas) e envia para tradução.
2. **API e Tradução (Node.js + Express):** o servidor valida a sessão via JWT, converte cada caractere para sua matriz de 6 pontos (`[1, 0, 0, 0, 0, 0]`, por exemplo) e disponibiliza a sequência para o microcontrolador.
3. **Atuação Mecânica (ESP32 + Solenoides):** o ESP32 recebe os estados de cada ponto e aciona os seis solenoides (DC 9V, curso de 4 mm), levantando os pinos correspondentes na célula braile.

## Tecnologias utilizadas

- **Front-end:** React, Vite, JavaScript, CSS
- **Back-end:** Node.js, Express, Prisma ORM, MySQL, JWT
- **Hardware e Firmware:** ESP32, WiFiManager, 6 micro eletroímãs solenoides (DC 9V)
- **Modelagem 3D:** Peças em formato `.stl` para acoplamento mecânico entre os solenoides e os furos da célula braile

## Estrutura do repositório

```text
├── backend/                  # API REST, autenticação JWT, Prisma e tabela de conversão Braille
│   ├── prisma/               # Schema e migrations do banco MySQL
│   └── src/
│       ├── controllers/      # Regras de negócio (usuários, autenticação, tradução, favoritos)
│       ├── middlewares/      # Validação de token JWT
│       ├── routes/           # Rotas da API
│       └── utils/            # Mapeamento dos caracteres em Braille (braileAlphabet.js)
├── frontend/                 # Aplicação web em React + Vite
│   └── src/
│       ├── componentes/      # Componentes de interface e acessibilidade
│       ├── paginas/          # Telas de login, cadastro, tradução e guia de montagem
│       └── servicos/         # Integração com a API (api.js, auth.js, favorito.js)
└── public/
    └── arquivos/             # Modelos 3D (.stl) para impressão das hastes de transmissão
```

## Peças para impressão 3D

Como os seis solenoides ocupam uma área maior do que o espaçamento padrão de uma célula braile, o protótipo utiliza hastes de transmissão impressas em 3D para guiar o movimento até cada furo:

- **`Conector.stl`:** haste reta utilizada nos solenoides centrais.
- **`Conector_Angulado_Esquerdo.stl`:** haste angulada para o solenoide da extremidade esquerda.
- **`Conector_Angulado_Direito.stl`:** haste angulada para o solenoide da extremidade direita.

## Configuração e execução

### 1. Back-end

Entre na pasta do servidor e instale as dependências:

```bash
cd backend
npm install
```

Configure o arquivo `.env` (na raiz do back-end ou em `prisma/.env`, conforme sua estrutura) com as variáveis de ambiente:

```env
DATABASE_URL="mysql://usuario:senha@localhost:3306/tcc"
JWT_SECRET="sua_chave_secreta"
PORT=3000
```

Crie as tabelas no MySQL com o Prisma e inicie o servidor:

```bash
npx prisma migrate deploy
npm run dev
```

### 2. Front-end

Em outro terminal, acesse a pasta do front-end e instale as dependências:

```bash
cd frontend
npm install
```

No arquivo `src/servicos/api.js`, aponte a constante `API_URL` para o endereço IPv4 da máquina onde o back-end está rodando:

```javascript
const API_URL = "http://SEU_IPV4_LOCAL:3000";
```

Inicie a aplicação:

```bash
npm run dev
```

### 3. Configuração de rede no ESP32

O firmware utiliza **WiFiManager** para evitar a necessidade de regravar o código toda vez que a rede Wi-Fi ou o IP do servidor mudar:

1. Ligue o ESP32 e pressione o botão conectado ao **GPIO 25** para abrir o portal cativo.
2. Conecte-se à rede Wi-Fi gerada pelo ESP32 no celular ou notebook.
3. No portal que abrir automaticamente, selecione a rede Wi-Fi local e informe o **IPv4** do computador onde o back-end está ativo.
