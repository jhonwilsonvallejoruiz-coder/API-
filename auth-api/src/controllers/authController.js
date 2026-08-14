// controllers/authController.js
// Contiene la logica de negocio de los dos endpoints del servicio:
// registrar un usuario nuevo e iniciar sesion con credenciales existentes.
// Los controladores solo se encargan de la logica; el enrutamiento
// (rutas y verbos HTTP) vive en routes/authRoutes.js.

const bcrypt = require("bcryptjs");
const Usuario = require("../models/Usuario");

// POST /api/auth/register
// Recibe { usuario, password } en el body y crea un nuevo documento
// en la coleccion "usuarios", guardando la contrasena ya encriptada.
async function registrar(req, res) {
  try {
    const { usuario, password } = req.body;

    // Validacion basica de entrada
    if (!usuario || !password) {
      return res.status(400).json({
        status: "error",
        message: "Usuario y contrasena son obligatorios.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        status: "error",
        message: "La contrasena debe tener al menos 6 caracteres.",
      });
    }

    // Verifica si el usuario ya existe (equivalente a un findOne)
    const existente = await Usuario.findOne({ usuario: usuario.toLowerCase() });
    if (existente) {
      return res.status(409).json({
        status: "error",
        message: "El usuario ya se encuentra registrado.",
      });
    }

    // Encripta la contrasena antes de guardarla (nunca se guarda en texto plano)
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Crea el nuevo documento en MongoDB
    const nuevoUsuario = await Usuario.create({
      usuario,
      password: passwordHash,
    });

    return res.status(201).json({
      status: "success",
      message: "Registro guardado correctamente.",
      data: {
        usuario: nuevoUsuario.usuario,
        creado: nuevoUsuario.createdAt,
      },
    });
  } catch (error) {
    // Cualquier error inesperado (ej. fallo de conexion a la BD)
    console.error("[registrar] Error:", error.message);
    return res.status(500).json({
      status: "error",
      message: "Error interno del servidor al registrar el usuario.",
    });
  }
}

// POST /api/auth/login
// Recibe { usuario, password } en el body, valida las credenciales
// contra la base de datos y responde segun el resultado.
async function login(req, res) {
  try {
    const { usuario, password } = req.body;

    if (!usuario || !password) {
      return res.status(400).json({
        status: "error",
        message: "Usuario y contrasena son obligatorios.",
      });
    }

    // Busca el usuario por su nombre de usuario
    const encontrado = await Usuario.findOne({ usuario: usuario.toLowerCase() });

    // Si no existe, o la contrasena no coincide, se responde con error
    // de autenticacion (se usa el mismo mensaje en ambos casos para no
    // revelar si el usuario existe o no, como buena practica de seguridad)
    if (!encontrado) {
      return res.status(401).json({
        status: "error",
        message: "Error en la autenticacion: usuario o contrasena incorrectos.",
      });
    }

    const passwordValida = await bcrypt.compare(password, encontrado.password);
    if (!passwordValida) {
      return res.status(401).json({
        status: "error",
        message: "Error en la autenticacion: usuario o contrasena incorrectos.",
      });
    }

    // Credenciales correctas
    return res.status(200).json({
      status: "success",
      message: "Autenticacion satisfactoria.",
      data: { usuario: encontrado.usuario },
    });
  } catch (error) {
    console.error("[login] Error:", error.message);
    return res.status(500).json({
      status: "error",
      message: "Error interno del servidor al iniciar sesion.",
    });
  }
}

// GET /api/auth/usuarios
// Lista todos los usuarios registrados en la base de datos.
// Solo devuelve el nombre de usuario y la fecha de creacion;
// NUNCA se debe exponer el password (ni siquiera el hash) en una respuesta pública.
// Este endpoint es de solo lectura y se usa para verificar visualmente
// que el registro efectivamente persiste los datos en MongoDB.
async function listarUsuarios(req, res) {
  try {
    // select("-password") excluye el campo password del resultado
    const usuarios = await Usuario.find().select("-password").sort({ createdAt: -1 });

    return res.status(200).json({
      status: "success",
      message: `Se encontraron ${usuarios.length} usuario(s) registrado(s).`,
      data: usuarios,
    });
  } catch (error) {
    console.error("[listarUsuarios] Error:", error.message);
    return res.status(500).json({
      status: "error",
      message: "Error interno del servidor al consultar los usuarios.",
    });
  }
}

module.exports = { registrar, login, listarUsuarios };