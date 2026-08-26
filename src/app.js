const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.urlencoded({ extended: true }));

// Estructura básica inicial. Las rutas de cada área (vehículos, ventas)
// se agregan en las ramas feature/* correspondientes.
app.get('/', (req, res) => {
  res.render('index', { titulo: 'Taller de Sistemas Inteligentes - Evaluación U1' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
