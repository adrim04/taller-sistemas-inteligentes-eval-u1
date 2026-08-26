const express = require('express');
const router = express.Router();
const Vehiculos = require('../data/vehiculos');

// Listado
router.get('/', (req, res) => {
  res.render('vehiculos/list', { vehiculos: Vehiculos.getAll() });
});

// Formulario alta
router.get('/nuevo', (req, res) => {
  res.render('vehiculos/form', { vehiculo: null, accion: '/vehiculos' });
});

// Alta
router.post('/', (req, res) => {
  const { nombre, marca, color, precio, anio, patente } = req.body;
  Vehiculos.add({ nombre, marca, color, precio, anio, patente });
  res.redirect('/vehiculos');
});

// Formulario edición
router.get('/:id/editar', (req, res) => {
  const vehiculo = Vehiculos.getById(req.params.id);
  res.render('vehiculos/form', { vehiculo, accion: `/vehiculos/${req.params.id}?_method=PUT` });
});

// Modificación
router.put('/:id', (req, res) => {
  const { nombre, marca, color, precio, anio, patente } = req.body;
  Vehiculos.update(req.params.id, { nombre, marca, color, precio, anio, patente });
  res.redirect('/vehiculos');
});

// Baja
router.delete('/:id', (req, res) => {
  Vehiculos.remove(req.params.id);
  res.redirect('/vehiculos');
});

module.exports = router;
