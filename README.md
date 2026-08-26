# Taller de Sistemas Inteligentes - Evaluación Unidad 1

Sistema de gestión de información con operaciones ABM (Altas, Bajas, Modificaciones)
en memoria, para dos áreas relacionadas:

1. **Vehículos**: registro de vehículos disponibles (nombre, marca, color, precio, año, patente).
2. **Ventas**: registro de ventas de vehículos (cliente, fecha, vehículo vendido, precio de venta).

## Stack tecnológico

- Node.js + Express (servidor y rutas)
- EJS (motor de vistas / templates HTML)
- Almacenamiento en memoria (arrays de JavaScript, sin base de datos)

## Estructura del proyecto

```
src/
  app.js              # Punto de entrada del servidor Express
  data/               # "Base de datos" en memoria (arrays)
  routes/             # Definición de rutas por área
  views/              # Vistas EJS (HTML)
public/
  css/                # Estilos
```

## Cómo correr el proyecto

```bash
npm install
npm start
```

La aplicación quedará disponible en `http://localhost:3000`.

## Estado del proyecto

Este commit contiene únicamente la estructura básica e inicial del proyecto
(scaffolding). Las funcionalidades de ABM se desarrollan en ramas `feature/*`
siguiendo un flujo tipo Gitflow (`main` → `develop` → `feature/x-nombre`).

## Documentación de IA utilizada

Ver el PDF adjunto en la entrega para el detalle de herramientas de IA
generativa y de revisión de código utilizadas, junto con los prompts.
