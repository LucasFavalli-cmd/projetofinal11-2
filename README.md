# 🎮 TaskFlow — Gerenciador de Tarefas

O **TaskFlow** é uma aplicação web de gerenciamento de tarefas que combina organização e produtividade com elementos de gamificação. Com uma identidade visual inspirada em jogos e na estética Pixel Art, o sistema transforma o cumprimento de tarefas em uma experiência mais dinâmica e interativa.

## 📌 Descrição do projeto

O projeto foi desenvolvido como trabalho final do curso técnico de **Desenvolvimento de Sistemas — 2º semestre**, com a proposta de criar uma aplicação web funcional utilizando React e JavaScript.

No TaskFlow, as atividades são apresentadas como missões. Ao concluir uma missão pela primeira vez, o usuário recebe pontos de experiência (XP). Também é possível desbloquear conquistas, receber bônus de XP e avançar de nível.

## 🎯 Objetivo

O principal objetivo do TaskFlow é facilitar a organização pessoal, permitindo cadastrar atividades, acompanhar prazos, visualizar o andamento das missões e acompanhar o progresso do usuário.

O sistema foi pensado para estudantes, profissionais e pessoas que desejam organizar compromissos, metas pessoais e outras responsabilidades.

## 🛠️ Tecnologias e ferramentas utilizadas

| Tecnologia / Ferramenta | Utilização |
|---|---|
| HTML5 | Estrutura das interfaces. |
| CSS3 | Estilização, identidade visual e responsividade. |
| JavaScript (ES6+) | Lógica, validações e interatividade. |
| React | Construção da interface por meio de componentes e estados. |
| Node.js | Ambiente de execução do backend. |
| Express.js | Criação do servidor e das rotas da API. |
| JSON | Armazenamento dos dados principais em arquivos no backend. |
| LocalStorage | Armazenamento, no navegador, de preferências e metadados visuais das missões. |
| Vite | Ambiente de desenvolvimento e build do frontend. |
| Figma | Prototipagem e planejamento visual. |
| Trello | Organização das atividades por meio de quadro Kanban. |
| Visual Studio Code | Ambiente de desenvolvimento. |
| Git e GitHub | Controle de versão e colaboração. |
| Vercel | Hospedagem do frontend. |
| Render | Hospedagem do backend. |

## ⚙️ Funcionalidades

### Gerenciamento de missões

- Cadastro, listagem, edição e exclusão de missões.
- Marcação de missões como pendentes, em andamento ou concluídas.
- Campos para nome, descrição, prioridade, categoria, data e horário de vencimento.
- Opção de missão única ou recorrente, com frequência diária, semanal ou mensal.
- Filtros e organização das missões por status e categoria.
- Possibilidade de criar uma missão sem categoria.

### Gerenciamento de categorias

- Criação, listagem, edição e exclusão de categorias personalizadas.
- Associação de missões às categorias.
- Possibilidade de manter missões sem categoria.
- O backend impede a exclusão de uma categoria que ainda esteja vinculada a uma missão.

### Dashboard

- Resumo da quantidade total de missões.
- Consulta das missões concluídas e pendentes.
- Exibição do nível, XP acumulado e progresso do jogador.
- Resumo das conquistas desbloqueadas.

### Conquistas, XP e níveis

- Cada missão concluída pela primeira vez concede **20 XP**.
- Conquistas são desbloqueadas conforme a quantidade de missões concluídas.
- Cada conquista concede um bônus de XP separado, conforme sua recompensa.
- A cada **100 XP acumulados**, o usuário avança um nível.
- A interface apresenta o XP acumulado e o progresso necessário para alcançar o próximo nível.
- O sistema registra as missões que já receberam pontuação para evitar conceder XP duplicado pela mesma missão.

| Conquista | Meta de missões | Bônus de XP |
|---|---:|---:|
| Primeiro passo | 1 | 50 XP |
| Persistência | 5 | 100 XP |
| Mestre das missões | 10 | 200 XP |
| Lenda do TaskFlow | 25 | 500 XP |

### Configurações

- Alternância entre tema claro e escuro.
- Controle de sons e efeitos da interface.
- Opção para mostrar ou ocultar os indicadores de XP e nível.
- Controle das animações.
- Preferência para notificações de conquistas.
- Personalização do nome de exibição.
- Escolha da tela inicial padrão entre Dashboard e Minhas Missões.

### Validações e feedback

- Validação dos campos obrigatórios dos formulários.
- Verificação de dados enviados à API.
- Verificação da existência de tarefas e categorias relacionadas.
- Mensagens de confirmação, sucesso e erro para as ações do usuário.
- Prevenção de pontuação duplicada para uma mesma missão.

## 🧩 Organização da aplicação

O projeto está dividido em duas partes principais:

- **Frontend (`React`):** interface, componentes, telas, formulários, navegação, estados e interação com o usuário.
- **Backend (`Node.js` e `Express`):** servidor, rotas da API, validações, regras de negócio e leitura/escrita dos arquivos JSON.

O frontend realiza requisições HTTP para a API do backend. No ambiente local, o Vite encaminha as requisições `/api` para o servidor Express na porta `3000`. Em produção, o frontend utiliza a URL pública do backend configurada pela variável `VITE_API_BASE`.

## 👥 Organização do desenvolvimento e divisão de responsabilidades

O desenvolvimento foi acompanhado por um quadro Kanban no Trello, com atividades organizadas em etapas de planejamento, desenvolvimento, revisão e conclusão. A prototipagem de alta fidelidade foi realizada no Figma.

As responsabilidades foram divididas entre os integrantes:

- **Lara Sato:** desenvolvimento do backend, incluindo servidor, rotas da API, regras de negócio, validações, armazenamento em JSON e sistema de progressão.
- **Lucas Favalli:** desenvolvimento do frontend, incluindo interface, componentes visuais, telas, interações e prototipagem no Figma.

Durante o desenvolvimento, as funcionalidades eram testadas a cada etapa. Foram verificados os fluxos de criação, edição, exclusão e conclusão de missões, o gerenciamento de categorias, o cálculo de XP, o desbloqueio de conquistas, a comunicação entre frontend e backend e a adaptação da interface a diferentes tamanhos de tela. Os erros identificados eram corrigidos e as funcionalidades relacionadas eram testadas novamente para verificar a integridade da aplicação.

## 🌿 Versionamento com Git e GitHub

O repositório do projeto é organizado com a seguinte estratégia de branches, conforme a orientação do projeto final:

| Branch | Finalidade |
|---|---|
| `main` | Versão estável do projeto, utilizada para publicação. |
| `develop` | Integração e testes das funcionalidades antes da versão final. |
| `feature/nome-da-funcionalidade` | Desenvolvimento isolado de cada funcionalidade. |

Exemplos de branches de funcionalidades:

- `feature/gerenciamento-missoes`
- `feature/categorias`
- `feature/conquistas-xp`
- `feature/responsividade`
- `feature/documentacao`

O fluxo de trabalho previsto é desenvolver cada funcionalidade em uma branch `feature`, abrir um **Pull Request** para integrá-la à `develop`, testar a integração e, quando estiver estável, abrir um Pull Request de `develop` para `main`.

> **Importante:** a descrição desta estratégia no README não cria as branches nem os Pull Requests automaticamente. Eles precisam existir no GitHub e ser utilizados durante o versionamento do projeto.

## 🚀 Como executar o projeto localmente

### 1. Pré-requisitos

- [Node.js](https://nodejs.org/) instalado.
- npm (instalado junto com o Node.js).
- [Git](https://git-scm.com/) para clonar o repositório.

### 2. Clonar o repositório

```bash
git clone https://github.com/LucasFavalli-cmd/projetofinal11-2.git
cd projetofinal11-2
```

### 3. Iniciar o backend

Abra um terminal na pasta raiz do projeto e execute:

```bash
cd taskflow/Backend
npm install
npm run dev
```

O backend ficará disponível localmente em:

```text
http://localhost:3000
```

A rota inicial deve responder com a mensagem `API do TaskFlow funcionando!`.

### 4. Iniciar o frontend

Abra **outro terminal** na pasta raiz do repositório (`projetofinal11-2`, onde está o `package.json` principal) e execute:

```bash
npm install
npm run dev
```

O Vite exibirá no terminal o endereço local para abrir o TaskFlow no navegador, normalmente `http://localhost:5173`.

Mantenha os dois terminais em execução enquanto utiliza a aplicação localmente: o frontend precisa do backend para consultar e salvar os dados principais.

### 5. Gerar a versão de produção do frontend

Na pasta raiz do projeto, execute:

```bash
npm run build
```

O Vite gera os arquivos de produção na pasta `dist`.

## ☁️ Publicação

A aplicação utiliza duas plataformas, cada uma responsável por uma parte do sistema:

- **Frontend — Vercel:** hospeda a interface React que o usuário acessa.
- **Backend — Render:** executa o servidor Express e disponibiliza a API.

O serviço do backend no Render utiliza a pasta `taskflow/Backend`, com o comando de instalação `npm install` e o comando de inicialização `npm start`.

No projeto do frontend no Vercel, a variável de ambiente abaixo aponta para a API publicada:

```text
VITE_API_BASE=https://taskflow-api-hyby.onrender.com/api
```

O endereço público do backend é:

- https://taskflow-api-hyby.onrender.com

**Link da aplicação publicada:** `INSERIR_AQUI_O_LINK_PUBLICO_DO_VERCEL`  
**Link do protótipo no Figma:** `INSERIR_AQUI_O_LINK_PUBLICO_DO_FIGMA`

## 🔗 Rotas da API

| Método HTTP | Rota | Descrição |
|---|---|---|
| GET | `/` | Verifica se a API está funcionando. |
| GET | `/api/tarefas` | Lista as missões. |
| POST | `/api/tarefas` | Cadastra uma missão. |
| PUT | `/api/tarefas/:id` | Atualiza uma missão. |
| DELETE | `/api/tarefas/:id` | Exclui uma missão. |
| GET | `/api/categorias` | Lista as categorias. |
| POST | `/api/categorias` | Cadastra uma categoria. |
| PUT | `/api/categorias/:id` | Atualiza uma categoria. |
| DELETE | `/api/categorias/:id` | Exclui uma categoria. |
| GET | `/api/conquistas` | Lista as conquistas e seus estados. |
| GET | `/api/dashboard` | Consulta o resumo do dashboard. |
| GET | `/api/dashboard/progresso` | Consulta o XP e o progresso do jogador. |

## 💾 Armazenamento de dados

O backend utiliza arquivos JSON, sem banco de dados externo. Os arquivos ficam em `taskflow/Backend/ArmazenamentoDados/`:

- `tarefas.JSON`: dados principais das missões.
- `categorias.JSON`: categorias cadastradas.
- `conquistas.JSON`: metas, recompensas e estados das conquistas.
- `progresso.JSON`: XP acumulado, nível, quantidade de missões concluídas e identificadores das missões que já receberam pontuação.

O LocalStorage do navegador guarda preferências de interface, nome de exibição e metadados visuais das missões, como prioridade, data, horário e recorrência. Esses metadados locais pertencem ao navegador utilizado e não são sincronizados automaticamente entre dispositivos.

**Observação sobre a hospedagem:** como os dados principais são gravados em arquivos no servidor, a permanência desses arquivos depende de armazenamento persistente configurado no provedor. Em um ambiente com sistema de arquivos temporário, os dados podem ser perdidos após reinicializações ou novos deploys.

## ℹ️ Observações

- A tela de boas-vindas/entrada é demonstrativa. A versão atual não implementa autenticação real de usuários nem cadastro de contas com e-mail e senha.
- O projeto não utiliza banco de dados: os dados principais são armazenados nos arquivos JSON do backend.
- A prioridade, data, horário e recorrência das missões são armazenados no LocalStorage do navegador; as informações centrais da missão são enviadas à API.

## 👥 Integrantes

- Lara Sato
- Lucas Favalli

**Curso:** Técnico em Desenvolvimento de Sistemas — 2º semestre  
**Instituição:** SENAI Morvan Figueiredo — Mooca  
**Professor:** Johnny Braga de Oliveira  
**Ano:** 2026

## 🙌 Considerações finais

O desenvolvimento do TaskFlow permitiu aplicar os conhecimentos do curso em planejamento, prototipagem, desenvolvimento frontend e backend, integração de API, manipulação de dados, versionamento com Git e GitHub e testes das funcionalidades.

**TaskFlow — Cumpra suas tarefas assim como cumpre uma fase de jogo!** 🎮
