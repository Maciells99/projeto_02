# ToDoList - Projeto Completo
Conteúdo: Backend (Node.js + Express + SQLite) e Frontend (HTML + Bootstrap 5 + Fetch API).

## Estrutura do projeto
```
todolist_project/
├── backend/
│   ├── package.json
│   ├── server.js
│   └── script_criacao.sql
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
└── README.md
```

---

## Passo a passo (ambiente de desenvolvimento)

### 1) Pré-requisitos
- Node.js (v16+ recomendado)
- npm (vem com Node.js)

### 2) Rodando o backend
Abra um terminal na pasta `backend` e execute:
```bash
cd backend
npm install
# Para desenvolvimento com reload automático (recomendo usar nodemon)
npm run dev
# ou em produção
npm start
```
O servidor irá rodar por padrão em `http://localhost:3000`.
A API disponível:
- `POST /tarefas` - criar tarefa (body JSON: { "descricao": "..." })
- `GET /tarefas` - listar tarefas
- `PUT /tarefas/:id` - alterna status (concluir / reativar)
- `DELETE /tarefas/:id` - remover tarefa

O arquivo SQLite (`database.db`) será criado automaticamente na primeira execução.

### 3) Rodando o frontend
Você pode abrir `frontend/index.html` diretamente no navegador ou servir por um servidor estático:
Exemplo com `serve`:
```bash
npm install -g serve
serve frontend
```
O frontend usa Bootstrap 5 via CDN e faz requisições para `http://localhost:3000`.

### 4) Observações
- O backend usa SQLite e cria a tabela automaticamente (veja `script_criacao.sql`).
- Se quiser usar outro host/porta, ajuste a constante `API` em `frontend/js/app.js`.

---

## Customizações possíveis
- Melhorar validação no frontend
- Buscar e filtrar tarefas
- Autenticação (JWT) e multiusuário
- Migrar para React ou outro framework
