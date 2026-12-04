# 🎮 TaskFlow — Gerenciador de Tarefas

O **TaskFlow** é uma aplicação web de gerenciamento de tarefas que combina organização e produtividade com elementos de gamificação. Com uma identidade visual inspirada em jogos e na estética Pixel Art, o sistema transforma o cumprimento de tarefas em uma experiência mais dinâmica e interativa.

## 📌 Descrição do projeto

O projeto foi desenvolvido como trabalho final do curso técnico de **Desenvolvimento de Sistemas**, com a proposta de criar um sistema que auxilie os usuários a organizar suas atividades, acompanhar suas obrigações e cumprir seus prazos.

Diferentemente de uma lista de tarefas convencional, o TaskFlow utiliza uma temática de jogo, na qual as atividades são apresentadas como missões. Ao concluir essas missões, o usuário pode acumular pontos de experiência (XP), evoluir de nível e desbloquear conquistas.

## 🎯 Objetivo

O principal objetivo do TaskFlow é facilitar a organização pessoal e auxiliar no gerenciamento de tarefas e prazos.

O sistema foi pensado para atender diferentes públicos, como estudantes, profissionais e pessoas que desejam organizar compromissos, metas pessoais, atividades de viagens e outras responsabilidades.

A proposta é tornar a organização mais intuitiva, motivadora e interativa, utilizando elementos de jogos para incentivar o cumprimento das tarefas.

## 🛠️ Tecnologias e ferramentas utilizadas

| Tecnologia / Ferramenta | Utilização |
|---|---|
| HTML5 | Estruturação das páginas da aplicação. |
| CSS3 | Estilização, identidade visual e responsividade. |
| JavaScript (ES6+) | Implementação da lógica e interatividade. |
| React | Construção da interface por meio de componentes. |
| Node.js | Ambiente de execução do backend. |
| Express.js | Criação do servidor e das rotas da API. |
| JSON | Armazenamento local dos dados da aplicação. |
| Figma | Prototipagem de alta fidelidade e planejamento visual. |
| Trello | Organização das etapas e tarefas por meio de Kanban. |
| Visual Studio Code | Ambiente de desenvolvimento. |
| Git e GitHub | Controle de versão e compartilhamento do código. |

## ⚙️ Funcionalidades

### Gerenciamento de tarefas

- Cadastro de novas tarefas.
- Listagem das tarefas cadastradas.
- Edição das informações das tarefas.
- Exclusão de tarefas.
- Marcação de tarefas como concluídas.
- Associação de tarefas a categorias.
- Possibilidade de cadastrar tarefas sem categoria.

### Gerenciamento de categorias

- Criação de categorias personalizadas.
- Listagem das categorias cadastradas.
- Edição de categorias.
- Exclusão de categorias.
- Vinculação de tarefas às respectivas categorias.
- Impedimento da exclusão de categorias que ainda estejam vinculadas a tarefas.

### Gamificação e progressão

- Recebimento de pontos de experiência (XP) ao concluir missões.
- Contabilização das missões concluídas.
- Evolução de nível conforme as conquistas desbloqueadas.
- Desbloqueio de conquistas de acordo com metas de conclusão.
- Recebimento de XP adicional pelas conquistas.
- Registro das datas de desbloqueio.
- Consulta do progresso do jogador.

### Validações e armazenamento

- Validação dos dados enviados à API.
- Verificação da existência de tarefas e categorias.
- Prevenção de pontuação duplicada para uma mesma missão.
- Armazenamento dos dados em arquivos JSON, sem necessidade de banco de dados.

## 🗂️ Organização do desenvolvimento

O desenvolvimento foi organizado por meio de um quadro Kanban no Trello, permitindo acompanhar as etapas do projeto, desde o levantamento inicial das necessidades até os testes e ajustes finais.

A prototipagem de alta fidelidade foi realizada no Figma, com a definição das telas, dos componentes e da identidade visual inspirada em jogos Pixel Art.

O trabalho foi dividido entre os integrantes:

- **Lara Sato:** desenvolvimento do backend, incluindo servidor, rotas da API, regras de negócio, validações, armazenamento JSON e sistema de progressão.
- **Lucas Favalli:** desenvolvimento do frontend, incluindo a interface, os componentes visuais e a prototipagem no Figma.

## 🚀 Como executar o projeto

### 1. Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- npm (instalado junto com o Node.js).
- [Git](https://git-scm.com/) (opcional, para clonar o repositório).

### 2. Clonar o repositório

Abra o terminal e execute:

```bash
git clone https://github.com/larasato-svg/ProjetoFinal--11-11.git
```

Entre na pasta do projeto:

```bash
cd ProjetoFinal--11-11
```

### 3. Executar o backend

Abra um terminal e acesse a pasta do backend:

```bash
cd taskflow/Backend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor em modo de desenvolvimento:

```bash
npm run dev
```

O servidor será iniciado em:

```text
http://localhost:3000
```

A mensagem abaixo indica que a API está funcionando:

```text
Servidor rodando em http://localhost:3000
```

### 4. Executar o frontend

Em outro terminal, acesse a pasta que contém o `package.json` do frontend React.

Instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

O Vite exibirá no terminal o endereço local para acessar a aplicação pelo navegador.

**Observação:** o backend e o frontend devem permanecer em execução simultaneamente para que a interface possa realizar requisições à API.

## 🔗 Rotas da API

O backend disponibiliza as seguintes rotas para comunicação com o frontend:

| Método HTTP | Rota | Descrição |
|---|---|---|
| GET | `/api/tarefas` | Lista as tarefas. |
| POST | `/api/tarefas` | Cadastra uma tarefa. |
| PUT | `/api/tarefas/:id` | Atualiza uma tarefa. |
| DELETE | `/api/tarefas/:id` | Exclui uma tarefa. |
| GET | `/api/categorias` | Lista as categorias. |
| POST | `/api/categorias` | Cadastra uma categoria. |
| PUT | `/api/categorias/:id` | Atualiza uma categoria. |
| DELETE | `/api/categorias/:id` | Exclui uma categoria. |
| GET | `/api/conquistas` | Lista as conquistas. |
| GET | `/api/dashboard` | Consulta o resumo do dashboard. |
| GET | `/api/dashboard/progresso` | Consulta o progresso do jogador. |

## 💾 Armazenamento de dados

O projeto utiliza arquivos JSON para armazenar as informações, dispensando a utilização de um banco de dados externo.

Os arquivos estão localizados na pasta `taskflow/Backend/ArmazenamentoDados/`:

- `tarefas.JSON`: armazena as tarefas cadastradas.
- `categorias.JSON`: armazena as categorias.
- `conquistas.JSON`: armazena as conquistas e seus estados de desbloqueio.
- `progresso.JSON`: armazena o XP, o nível, a quantidade de missões concluídas e as tarefas já pontuadas.

## 👥 Integrantes

- Lara Sato
- Lucas Favalli

**Curso:** Técnico em Desenvolvimento de Sistemas — 2º semestre  
**Instituição:** Senai Morvan Figueiredo - Mooca 
**Professor(a):** Johnny Braga  
**Ano:** 2026

## 🙌 Considerações finais

O TaskFlow foi desenvolvido com o propósito de demonstrar como a tecnologia e os elementos de gamificação podem ser combinados para tornar a organização de tarefas mais dinâmica e motivadora.

O projeto também proporcionou a aplicação prática dos conhecimentos adquiridos durante o curso, envolvendo planejamento, prototipagem, desenvolvimento frontend e backend, organização de código, controle de versão e testes.

**TaskFlow — Cumpra suas tarefas assim como cumpre uma fase de jogo!** 🎮
