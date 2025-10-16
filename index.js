'use strict';

const mongoose = require('mongoose');
const app = require('./app');
const port = 3000;

// Conectar a MongoDB
mongoose.connect('mongodb://localhost:27017/portafolio')
.then(() => {
  console.log('✅ Conexión a la base de datos exitosa');

  // Levantar servidor
  app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
  });
})
.catch(err => console.error('❌ Error de conexión:', err));
