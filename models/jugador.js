'use strict';

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const jugadoresSchema = new Schema({
  name: String,
  edad: Number,
  posicion: String,
  equipo: String
});

module.exports = mongoose.model('Jugadores', jugadoresSchema);
