# Minha primeira API em Node.js

Este projeto e a minha primeira API em Node.js.

A ideia principal foi praticar os fundamentos de backend criando uma API de gerenciamento de tarefas (CRUD), com persistencia em arquivo local e importacao em massa via CSV.

## Sobre o projeto

A API permite:

- Criar tarefas
- Listar tarefas
- Buscar tarefas por titulo ou descricao
- Atualizar tarefas por id
- Remover tarefas por id
- Marcar e desmarcar tarefas como concluidas
- Importar tarefas de um arquivo CSV

Cada tarefa possui:

- id
- title
- description
- completed_at
- created_at
- updated_at

## O que eu usei

- Node.js (modulos nativos)
- HTTP nativo do Node (sem framework)
- fs para leitura e escrita do banco local (db.json)
- csv-parse para leitura do arquivo CSV
- Streams + async iterator (for await...of)
- JavaScript (ES Modules)

## Estrutura principal

- src/server.js: sobe o servidor HTTP
- src/routes.js: define as rotas e regras de negocio
- src/database.js: camada de persistencia em db.json
- src/import-csv.js: script para importar tarefas do CSV
- tasks.csv: arquivo de entrada para importacao
- db.json: banco de dados local em JSON

## Como executar

### 1. Instalar dependencias

npm install

### 2. Rodar a API

npm run dev

A API sobe em:
http://localhost:3333

### 3. Importar tarefas por CSV

Com a API rodando em outro terminal:

npm run import:csv

O script le o arquivo tasks.csv e envia um POST /tasks para cada linha valida.

## Formato do CSV

Exemplo de arquivo tasks.csv:

```csv
title,description
Task 01,Descricao da Task 01
Task 02,Descricao da Task 02
Task 03,Descricao da Task 03
Task 04,Descricao da Task 04
Task 05,Descricao da Task 05
```

## Rotas da API

- POST /tasks
  - Cria uma nova tarefa
  - Body: title, description

- GET /tasks
  - Lista tarefas
  - Query opcional: search

- PUT /tasks/:id
  - Atualiza title e description

- PATCH /tasks/:id/complete
  - Alterna o status de conclusao da tarefa
  - completed_at alterna entre null e data atual

- DELETE /tasks/:id
  - Remove uma tarefa por id

## Aprendizados

Durante esse desafio eu pratiquei:

- Criacao de API sem framework
- Manipulacao de rotas e metodos HTTP
- Persistencia local em arquivo JSON
- Validacoes de id e regras de negocio
- Importacao de dados com CSV usando streams

---

Desafio proposto pela Rocketseat.
