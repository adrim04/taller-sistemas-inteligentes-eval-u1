const express = require('express');
const router = express.Router();
const Vehiculos = require('../data/vehiculos');

function validarDatos(body) {
  const errores = [];
  const nombre = (body.nombre || '').trim();
  const marca = (body.marca || '').trim();
  const color = (body.color || '').trim();
  const patente = (body.patente || '').trim();
  const precio = Number(body.precio);
  const anio = Number(body.anio);

  if (!nombre) errores.push('El nombre es obligatorio.');
  if (!marca) errores.push('La marca es obligatoria.');
  if (!patente) errores.push('La patente es obligatoria.');
  if (Number.isNaN(precio) || precio < 0) errores.push('El precio debe ser un número válido mayor o igual a 0.');
  if (Number.isNaN(anio) || anio < 1900 || anio > 2100) errores.push('El año debe ser un número válido.');

  return { errores, datos: { nombre, marca, color, precio, anio, patente } };
}

// Listado
router.get('/', (req, res) => {
  res.render('vehiculos/list', { vehiculos: Vehiculos.getAll() });
});

// Formulario alta
router.get('/nuevo', (req, res) => {
  res.render('vehiculos/form', { vehiculo: null, accion: '/vehiculos', errores: [] });
});

// Alta
router.post('/', (req, res) => {
  const { errores, datos } = validarDatos(req.body);
  if (errores.length) {
    return res.status(400).render('vehiculos/form', { vehiculo: req.body, accion: '/vehiculos', errores });
  }
  Vehiculos.add(datos);
  res.redirect('/vehiculos');
});

// Formulario edición
router.get('/:id/editar', (req, res) => {
  const vehiculo = Vehiculos.getById(req.params.id);
  if (!vehiculo) {
    return res.status(404).send('Vehículo no encontrado.');
  }
  res.render('vehiculos/form', { vehiculo, accion: `/vehiculos/${req.params.id}?_method=PUT`, errores: [] });
});

// Modificación
router.put('/:id', (req, res) => {
  const existente = Vehiculos.getById(req.params.id);
  if (!existente) {
    return res.status(404).send('Vehículo no encontrado.');
  }
  const { errores, datos } = validarDatos(req.body);
  if (errores.length) {
    return res.status(400).render('vehiculos/form', {
      vehiculo: { ...req.body, id: req.params.id },
      accion: `/vehiculos/${req.params.id}?_method=PUT`,
      errores
    });
  }
  Vehiculos.update(req.params.id, datos);
  res.redirect('/vehiculos');
});

// Baja
router.delete('/:id', (req, res) => {
  const existente = Vehiculos.getById(req.params.id);
  if (!existente) {
    return res.status(404).send('Vehículo no encontrado.');
  }
  Vehiculos.remove(req.params.id);
  res.redirect('/vehiculos');
});

module.exports = router;
