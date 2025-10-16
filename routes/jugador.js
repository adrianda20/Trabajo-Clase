'use strict';

const express = require('express');
const router = express.Router();
const jugadoresController = require('../controllers/jugador');

// CRUD
router.post('/', jugadoresController.createJugadores);      // Crear
router.get('/', jugadoresController.getJugadores);         // Listar
router.get('/:id', jugadoresController.getJugadoresById);   // Obtener uno
router.put('/:id', jugadoresController.updateJugadores);    // Actualizar
router.delete('/:id', jugadoresController.deleteJugadores); // Eliminar

module.exports = router;