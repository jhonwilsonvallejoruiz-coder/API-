// models/Usuario.js
// Define el esquema de la coleccion "usuarios" en MongoDB.
// Cada documento representa una cuenta registrada en el servicio.

const mongoose = require("mongoose");

const usuarioSchema = new mongoose.Schema(
  {
    usuario: {
      type: String,
      required: [true, "El usuario es obligatorio"],
      unique: true, // evita usuarios duplicados a nivel de base de datos
      trim: true,
      lowercase: true,
      minlength: 3,
    },
    password: {
      type: String,
      required: [true, "La contrasena es obligatoria"],
      // Aqui se guarda el HASH de la contrasena, nunca el texto plano
    },
  },
  {
    timestamps: true, // agrega automaticamente createdAt y updatedAt
  }
);

module.exports = mongoose.model("Usuario", usuarioSchema);
