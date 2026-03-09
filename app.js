const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const PORT = 3000;


const db = new Database("productos.db");


db.prepare(`
CREATE TABLE IF NOT EXISTS productos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT,
  stock INTEGER,
  precio REAL
)
`).run();


const count = db.prepare("SELECT COUNT(*) AS total FROM productos").get();
if(count.total === 0){
  const insert = db.prepare("INSERT INTO productos (nombre, stock, precio) VALUES (?, ?, ?)");
  insert.run("Teclado", 10, 5000);
  insert.run("Mouse", 20, 3000);
  insert.run("Monitor", 5, 40000);
}


app.get("/productos", (req, res) => {
  const productos = db.prepare("SELECT id, nombre, stock, precio FROM productos ORDER BY id ASC").all();
  res.json(productos);
});


app.get("/productos/:id", (req, res) => {
  const producto = db.prepare("SELECT id, nombre, stock, precio FROM productos WHERE id = ?").get(req.params.id);
  if(!producto) return res.json({ mensaje: "Producto no encontrado" });
  res.json(producto);
});


app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});