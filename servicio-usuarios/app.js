const express = require("express");

const app = express();
const PORT = 3000;

const usuarios = [
  { id: 1, nombre: "Carlos Arturo" },
  { id: 2, nombre: "María López" }
];

app.get("/usuarios", (req, res) => {
  res.json(usuarios);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});