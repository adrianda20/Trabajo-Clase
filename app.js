'use strict';

const express = require('express');
const bodyParser = require('body-parser');

const app = express();

// Middlewares
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Rutas de prueba
app.get('/', (req, res) => {
  res.send('Servidor funcionando ✅');
});

// Importar rutas de jugadores
const jugadoresRoutes = require('./routes/jugador');
app.use('/api/jugadores', jugadoresRoutes);

module.exports = app;
