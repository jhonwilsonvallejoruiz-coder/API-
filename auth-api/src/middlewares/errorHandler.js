// middlewares/errorHandler.js
// Middleware final de la tuberia de peticiones: captura cualquier
// ruta no definida y devuelve una respuesta JSON consistente (404),
// en vez de dejar que Express muestre su pagina de error por defecto.

function rutaNoEncontrada(req, res) {
  res.status(404).json({
    status: "error",
    message: `La ruta ${req.method} ${req.originalUrl} no existe en esta API.`,
  });
}

module.exports = { rutaNoEncontrada };
