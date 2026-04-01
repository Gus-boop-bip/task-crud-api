// middleware/errorHandler.js

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Error de validación (ej: Sequelize)
  if (err.name === "SequelizeValidationError") {
    return res.status(400).json({
      error: "Error de validación",
      details: err.errors.map(e => e.message)
    });
  }

  // Error personalizado
  if (err.statusCode) {
    return res.status(err.statusCode).json({
      error: err.message
    });
  }

  // Error general
  res.status(500).json({
    error: "Error interno del servidor"
  });
};

module.exports = errorHandler;