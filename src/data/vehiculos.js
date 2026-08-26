// "Base de datos" en memoria para el área de Vehículos.
let vehiculos = [
  { id: 1, nombre: 'Corolla', marca: 'Toyota', color: 'Blanco', precio: 25000, anio: 2022, patente: 'ABC123' },
  { id: 2, nombre: 'Onix', marca: 'Chevrolet', color: 'Gris', precio: 18000, anio: 2021, patente: 'DEF456' }
];

function getAll() {
  return vehiculos;
}

let nextId = vehiculos.reduce((maxId, vehiculo) => Math.max(maxId, vehiculo.id), 0) + 1;

function getById(id) {
  return vehiculos.find(v => v.id === Number(id));
}

function add(vehiculo) {
  const nuevo = { id: nextId++, ...vehiculo };
  vehiculos.push(nuevo);
  return nuevo;
}

function update(id, datos) {
  const v = getById(id);
  if (!v) return null;
  Object.assign(v, datos);
  return v;
}

function remove(id) {
  vehiculos = vehiculos.filter(v => v.id !== Number(id));
}

module.exports = { getAll, getById, add, update, remove };
