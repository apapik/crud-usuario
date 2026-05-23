const express = require("express");
const { Pool } = require("pg");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

// 👉 VER TODOS
app.get("/usuarios", async (req, res) => {
    const result = await pool.query("SELECT * FROM usuarios");
    res.json(result.rows);
});

// 👉 AGREGAR
app.post("/usuarios", async (req, res) => {
    const { nombre } = req.body;

    const result = await pool.query(
        "INSERT INTO usuarios(nombre) VALUES($1) RETURNING *",
        [nombre]
    );

    res.json(result.rows[0]);
});

// 👉 ELIMINAR
app.delete("/usuarios/:id", async (req, res) => {
    await pool.query("DELETE FROM usuarios WHERE id=$1", [req.params.id]);
    res.json({ ok: true });
});

app.listen(3000, () => console.log("Servidor listo"));