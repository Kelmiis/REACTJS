# OneLibro - Proyecto Final de E-commerce de libros
Este proyecto consiste en una aplicación web de e-commerce de una sola página para una tienda de libros, desarrollada completamente en React.
La aplicación permite a los usuarios navegar por un catálogo de productos, ver detalles, filtrar por categorías, agregar productos a un carrito de compras y finalizar la compra a través de un formulario que genera una orden en una base de datos de Firebase.

## Características Principales

* **Catálogo de Productos**: Muestra los productos (libros) desde una base de datos en Firestore.
* **Navegación**: Rutas para la página principal, categorías y detalles de productos usando React Router.
* **Carrito de Compras**: Funcionalidad completa para agregar productos, ver el carrito y limpiarlo, todo manejado con Context API.
* **Checkout**: Formulario para ingresar datos del comprador que genera una orden de compra.
* **Integración con Firebase**:
    * **Firestore** como base de datos para productos y órdenes.
    * **Actualización de Stock**: El stock de los productos se descuenta automáticamente después de cada compra generada. 

## Tecnologías Utilizadas

* **[React.js](https://reactjs.org/)**: Librería principal para construir la interfaz de usuario.
* **[Vite](https://vitejs.dev/)**: Herramienta de construcción y servidor de desarrollo local.
* **[React Router DOM](https://reactrouter.com/)**: Para la gestión de rutas y navegación.
* **[Firebase](https://firebase.google.com/)**:
    * **Firestore**: Como base de datos NoSQL en la nube.
* **CSS**: Para el estilo de los componentes.


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
