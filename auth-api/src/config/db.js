// config/db.js
// Encapsula la conexion a MongoDB usando Mongoose.
// Se exporta como una funcion para poder invocarla desde server.js
// y mantener la logica de conexion separada del resto de la app.

const mongoose = require("mongoose");

async function conectarDB() {
  try {
    // mongoose.connect retorna una Promise; usamos await para
    // detener la ejecucion hasta que la conexion se establezca.
    await mongoose.connect(process.env.MONGO_URI);
    console.log("[DB] Conexion a MongoDB establecida correctamente");
  } catch (error) {
    // Si la conexion falla, se registra el error y se detiene el proceso,
    // ya que la API no tiene sentido sin la base de datos disponible.
    console.error("[DB] Error al conectar a MongoDB:", error.message);
    process.exit(1);
  }
}

module.exports = conectarDB;
