// "Base de datos" en memoria para el área de Ventas.
let ventas = [
  { id: 1, cliente: 'María González', fecha: '2026-08-01', vehiculoId: 1, precioVenta: 26000 },
  { id: 2, cliente: 'Juan Pérez', fecha: '2026-08-05', vehiculoId: 2, precioVenta: 19000 }
];

let nextId = ventas.reduce((maxId, venta) => Math.max(maxId, venta.id), 0) + 1;

function getAll() {
  return ventas;
}

function getById(id) {
  return ventas.find(venta => venta.id === Number(id));
}

function add(venta) {
  while (ventas.some(actual => actual.id === nextId)) {
    nextId += 1;
  }
  const nueva = { id: nextId++, ...venta };
  ventas.push(nueva);
  return nueva;
}

function update(id, datos) {
  const venta = getById(id);
  if (!venta) return null;
  Object.assign(venta, datos);
  return venta;
}

function remove(id) {
  const cantidadInicial = ventas.length;
  ventas = ventas.filter(venta => venta.id !== Number(id));
  return ventas.length < cantidadInicial;
}

module.exports = { getAll, getById, add, update, remove };
