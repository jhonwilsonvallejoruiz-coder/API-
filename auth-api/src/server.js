// server.js
// Punto de entrada de la API. Aqui se configura Express, se conectan
// los middlewares globales, las rutas y se levanta el servidor HTTP.

require("dotenv").config(); // carga las variables definidas en .env

const express = require("express");
const cors = require("cors");
const conectarDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const { rutaNoEncontrada } = require("./middlewares/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- Middlewares globales ----------
app.use(cors()); // permite peticiones desde el frontend (otro origen)
app.use(express.json()); // permite leer JSON en el body de las peticiones

// ---------- Ruta de verificacion rapida ----------
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "API de autenticacion activa. Consulta /api/auth/register y /api/auth/login",
  });
});

// ---------- Rutas del servicio ----------
app.use("/api/auth", authRoutes);

// ---------- Middleware para rutas no encontradas ----------
app.use(rutaNoEncontrada);

// ---------- Arranque del servidor ----------
// Primero se conecta la base de datos y, solo si la conexion es exitosa,
// se pone el servidor a escuchar peticiones.
conectarDB().then(() => {
  app.listen(PORT, () => {
    console.log(`[Server] API escuchando en http://localhost:${PORT}`);
  });
});
