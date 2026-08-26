const express = require('express');
const router = express.Router();
const Ventas = require('../data/ventas');
const Vehiculos = require('../data/vehiculos');

function validarFecha(fecha) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
  const [anio, mes, dia] = fecha.split('-').map(Number);
  const fechaValida = new Date(Date.UTC(anio, mes - 1, dia));
  return fechaValida.getUTCFullYear() === anio
    && fechaValida.getUTCMonth() === mes - 1
    && fechaValida.getUTCDate() === dia;
}

function validarDatos(body) {
  const errores = [];
  const cliente = (body.cliente || '').trim();
  const fecha = (body.fecha || '').trim();
  const vehiculoId = Number(body.vehiculoId);
  const precioVenta = Number(body.precioVenta);

  if (!cliente) errores.push('El cliente es obligatorio.');
  if (!validarFecha(fecha)) errores.push('La fecha debe ser válida.');
  if (!Number.isInteger(vehiculoId) || vehiculoId <= 0 || !Vehiculos.getById(vehiculoId)) {
    errores.push('Debe seleccionar un vehículo válido.');
  }
  if (!Number.isFinite(precioVenta) || precioVenta < 0) {
    errores.push('El precio de venta debe ser un número válido mayor o igual a 0.');
  }

  return { errores, datos: { cliente, fecha, vehiculoId, precioVenta } };
}

function renderFormulario(res, venta, accion, errores, status = 200) {
  return res.status(status).render('ventas/form', {
    venta,
    vehiculos: Vehiculos.getAll(),
    accion,
    errores
  });
}

// Listado
router.get('/', (req, res) => {
  res.render('ventas/list', {
    ventas: Ventas.getAll(),
    vehiculos: Vehiculos.getAll()
  });
});

// Formulario alta
router.get('/nuevo', (req, res) => {
  renderFormulario(res, null, '/ventas', []);
});

// Alta
router.post('/', (req, res) => {
  const { errores, datos } = validarDatos(req.body);
  if (errores.length) {
    return renderFormulario(res, req.body, '/ventas', errores, 400);
  }
  Ventas.add(datos);
  res.redirect('/ventas');
});

// Formulario edición
router.get('/:id/editar', (req, res) => {
  const venta = Ventas.getById(req.params.id);
  if (!venta) {
    return res.status(404).send('Venta no encontrada.');
  }
  renderFormulario(res, venta, `/ventas/${req.params.id}?_method=PUT`, []);
});

// Modificación
router.put('/:id', (req, res) => {
  const existente = Ventas.getById(req.params.id);
  if (!existente) {
    return res.status(404).send('Venta no encontrada.');
  }
  const { errores, datos } = validarDatos(req.body);
  if (errores.length) {
    return renderFormulario(res, { ...req.body, id: req.params.id }, `/ventas/${req.params.id}?_method=PUT`, errores, 400);
  }
  Ventas.update(req.params.id, datos);
  res.redirect('/ventas');
});

// Baja
router.delete('/:id', (req, res) => {
  const existente = Ventas.getById(req.params.id);
  if (!existente) {
    return res.status(404).send('Venta no encontrada.');
  }
  Ventas.remove(req.params.id);
  res.redirect('/ventas');
});

module.exports = router;
