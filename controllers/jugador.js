'use strict';

const Jugadores = require('../models/jugador');

// Crear un proyecto
exports.createJugadores = async (req, res) => {
  try {
    const jugadores = new Jugadores(req.body);
    await jugadores.save();
    res.status(201).json(jugadores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Listar todos los proyectos
exports.getJugadores = async (req, res) => {
  try {
    const jugadores = await Jugadores.find();
    res.status(200).json(jugadores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obtener un proyecto por ID
exports.getJugadoresById = async (req, res) => {
  try {
    const jugadores = await Jugadores.findById(req.params.id);
    if (!jugadores) return res.status(404).json({ message: "Proyecto no encontrado" });
    res.status(200).json(jugadores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar un proyecto
exports.updateJugadores = async (req, res) => {
  try {
    const jugadores = await Jugadores.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!jugadores) return res.status(404).json({ message: "Proyecto no encontrado" });
    res.status(200).json(jugadores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar un proyecto
exports.deleteJugadores = async (req, res) => {
  try {
    const jugadores = await Jugadores.findByIdAndDelete(req.params.id);
    if (!jugadores) return res.status(404).json({ message: "Proyecto no encontrado" });
    res.status(200).json({ message: "Proyecto eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
