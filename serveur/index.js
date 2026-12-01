import express from "express";
import { DatabaseSync } from "node:sqlite";

// Ouvre (ou crée) la base de données dans un fichier
const db = new DatabaseSync("taches.db");
db.exec(`
CREATE TABLE IF NOT EXISTS taches (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 texte TEXT NOT NULL
 )
`);

const app = express();
app.use(express.json());

// Lire toutes les tâches
app.get("/api/taches", (req, res) => {
 const taches = db.prepare("SELECT id, texte FROM taches ORDER BY id").all();
 res.json(taches);
});

// Ajouter une tâche
app.post("/api/taches", (req, res) => {
 const texte = (req.body.texte || "").trim();
 if (!texte) return res.status(400).json({ erreur: "texte requis" });
 const r = db.prepare("INSERT INTO taches (texte) VALUES (?)").run(texte);
 res.status(201).json({ id: Number(r.lastInsertRowid), texte });
});

// Supprimer une tâche
app.delete("/api/taches/:id", (req, res) => {
 db.prepare("DELETE FROM taches WHERE id = ?").run(req.params.id);
 res.status(204).end();
});

app.listen(3001, () => console.log("API sur [http://localhost:3001%22)]http://localhost:3001"));