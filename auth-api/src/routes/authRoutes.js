// routes/authRoutes.js
// Define los endpoints del servicio de autenticacion y los conecta
// con sus funciones controladoras correspondientes.

const express = require("express");
const router = express.Router();
const { registrar, login, listarUsuarios } = require("../controllers/authController");

// POST /api/auth/register -> crea un nuevo usuario
router.post("/register", registrar);

// POST /api/auth/login -> valida credenciales de un usuario existente
router.post("/login", login);

// GET /api/auth/usuarios -> lista los usuarios registrados (sin password)
router.get("/usuarios", listarUsuarios);

module.exports = router;