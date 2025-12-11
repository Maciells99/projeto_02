import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(bodyParser.json());

async function initDb() {
  const db = await open({
    filename: path.join(__dirname, "database.db"),
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS tarefas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        descricao TEXT NOT NULL,
        status BOOLEAN DEFAULT 0,
        data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  return db;
}

const dbPromise = initDb();

// POST - Criar tarefa
app.post("/tarefas", async (req, res) => {
  try {
    const { descricao } = req.body;
    if (!descricao || !descricao.trim()) return res.status(400).json({ error: "Descrição é obrigatória" });

    const db = await dbPromise;
    const result = await db.run("INSERT INTO tarefas (descricao) VALUES (?)", descricao.trim());
    const tarefa = await db.get("SELECT * FROM tarefas WHERE id = ?", result.lastID);
    res.status(201).json(tarefa);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro interno" });
  }
});

// GET - Listar todas
app.get("/tarefas", async (req, res) => {
  try {
    const db = await dbPromise;
    const tarefas = await db.all("SELECT * FROM tarefas ORDER BY data_criacao DESC");
    res.json(tarefas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro interno" });
  }
});

// PUT - Alterna status
app.put("/tarefas/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const db = await dbPromise;
    const tarefa = await db.get("SELECT * FROM tarefas WHERE id = ?", id);
    if (!tarefa) return res.status(404).json({ error: "Tarefa não encontrada" });

    const novoStatus = tarefa.status ? 0 : 1;
    await db.run("UPDATE tarefas SET status = ? WHERE id = ?", novoStatus, id);
    const updated = await db.get("SELECT * FROM tarefas WHERE id = ?", id);
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro interno" });
  }
});

// DELETE - Remover
app.delete("/tarefas/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const db = await dbPromise;
    await db.run("DELETE FROM tarefas WHERE id = ?", id);
    res.json({ message: "Tarefa removida" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro interno" });
  }
});

// health
app.get("/", (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
