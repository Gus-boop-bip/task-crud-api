require('dotenv').config();
const app = require('./src/app');
const { sequelize, connectDB } = require('./src/config/database');

const PORT = process.env.PORT || 3000;

connectDB();

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
});