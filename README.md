# Ecommerce React JS

Aplicación de comercio electrónico desarrollada con React, React Router, Bootstrap y Firebase Firestore para poner en practica mis conocimientos en frontEnd.

## Funcionalidades

- Catálogo de productos.
- Filtrado por categorías.
- Detalle de producto.
- Carrito de compras.
- Inicio y cierre de sesión.
- Consulta y gestión básica de pedidos.

## Requisitos

- Node.js 16 o superior.
- npm.
- Una cuenta y proyecto de Firebase con Firestore habilitado.

## Instalación

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Configura la conexión de Firebase en `src/firebase/config.js`.

   Puedes usar un proyecto propio reemplazando los valores de `firebaseConfig`.

3. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   También puedes usar el comando original de Create React App:

   ```bash
   npm start
   ```

La aplicación estará disponible en `http://localhost:3000`.

## Scripts disponibles

- `npm run dev`: inicia el entorno de desarrollo (abre `http://localhost:3000`).
- `npm start`: alias original de Create React App para iniciar el entorno de desarrollo.
- `npm test`: ejecuta las pruebas en modo interactivo.
- `npm run test:ci`: ejecuta todas las pruebas una sola vez y termina.
- `npm run test:coverage`: ejecuta las pruebas y genera el reporte de cobertura.
- `npm run build`: genera la versión optimizada en `build/`.

## Estructura principal

- `src/components`: componentes de interfaz.
- `src/context`: contextos de autenticación y carrito.
- `src/firebase`: configuración y conexión con Firebase.
- `src/router`: rutas públicas y privadas.
- `src/img`: recursos gráficos.
- `public`: archivos estáticos y plantilla HTML.
- `test`: pruebas espejo organizadas por área o módulo.
- `coverage`: reportes HTML y LCOV generados por Jest.

## Tecnologías

- React 18
- React Router 6
- Bootstrap 5
- React Bootstrap
- Firebase 9
