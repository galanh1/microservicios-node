const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3001;

app.get("/pedidos", async (req, res) => {
  try {
    const respuesta = await axios.get("http://localhost:3000/usuarios");

    const usuarios = respuesta.data;

    const pedido = {
      pedidoId: 101,
      cliente: usuarios[0].nombre,
      producto: "Celular",
      valor: 1200000
    };

    res.json(pedido);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al comunicarse con el servicio de usuarios"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});