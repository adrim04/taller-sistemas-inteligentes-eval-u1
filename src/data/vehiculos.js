// "Base de datos" en memoria para el área de Vehículos.
let vehiculos = [
  { id: 1, nombre: 'Corolla', marca: 'Toyota', color: 'Blanco', precio: 25000, anio: 2022, patente: 'ABC123' },
  { id: 2, nombre: 'Onix', marca: 'Chevrolet', color: 'Gris', precio: 18000, anio: 2021, patente: 'DEF456' }
];

function getAll() {
  return vehiculos;
}

function getById(id) {
  return vehiculos.find(v => v.id == id);
}

function add(vehiculo) {
  const nuevo = { id: vehiculos.length + 1, ...vehiculo };
  vehiculos.push(nuevo);
  return nuevo;
}

function update(id, datos) {
  const v = getById(id);
  Object.assign(v, datos);
  return v;
}

function remove(id) {
  vehiculos = vehiculos.filter(v => v.id != id);
}

module.exports = { getAll, getById, add, update, remove };
