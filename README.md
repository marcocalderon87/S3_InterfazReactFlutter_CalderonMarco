* TaskFlow S4 - Proyecto final

** Descripción del proyecto

TaskFlow S4 es una aplicación web desarrollada con React que permite consultar tareas desde una API externa, visualizar su información y filtrarlas según su estado.

Para este proyecto se utilizó como base la aplicación desarrollada durante la semana 3, incorporando mejoras relacionadas con las buenas prácticas, optimización, accesibilidad y pruebas automatizadas.

** Tecnologías utilizadas

React
JavaScript
HTML5 y CSS3
Vite
React Router
Fetch API
Vitest
React Testing Library
GitHub
Netlify

** API utilizada

Nombre: JSONPlaceholder.
URL base:
https://jsonplaceholder.typicode.com/users/1/todos

** Requisitos

Node.js y npm.
Visual Studio Code u otro editor de código.
Navegador web.
Conexión a Internet.

** Instalación y ejecución local

1- Descargar el repositorio.
2- Abrir la carpeta del proyecto en Visual Studio Code.
3- Abrir la terminal.
4- Ejecutar el comando npm install.
5- Ejecutar el comando npm run dev.
6- Abrir la dirección que aparece en la terminal.
Se requiere conexión a Internet para consultar los datos de la API.

** Uso de la aplicación

Desde la pantalla Inicio se puede ingresar a Mis tareas, consultar los datos de la API, revisar los contadores y filtrar las tareas pendientes o completadas.
También se puede utilizar el botón Actualizar tareas para realizar una nueva consulta.

** Estructura del proyecto

components: componentes reutilizables.
pages: pantallas de la aplicación.
services: comunicación con la API.
tests: pruebas automatizadas.
App.jsx: organización de componentes y rutas.
App.css: estilos y diseño responsivo.
main.jsx: inicio de React.

** Mejoras de la versión final

Optimización del cálculo de las tareas completadas.
Carga de componentes cuando se necesitan.
Mejoras de SEO y accesibilidad.
Incorporación de pruebas automatizadas.
Preparación de las rutas para el despliegue.

** Pruebas automatizadas

Para realizar las pruebas se utiliza el siguiente comando:
npm test
Resultados obtenidos:
Total de pruebas: 7
Pruebas aprobadas: 11
Pruebas fallidas: 0

** Construcción de la aplicación

Para generar la versión de producción se utiliza:
npm run build
La carpeta generada es dist.

** Comparación de versiones

Versión original: main.
Versión mejorada: despliegue-final.
Enlace de comparación: https://github.com/marcocalderon87/S3_InterfazReactFlutter_CalderonMarco/compare/main...despliegue-final

** Despliegue

Plataforma utilizada: Netlify.
Enlace público: https://taskflow-s4-calderonmarco.netlify.app/

** Referencias

*** Material de estudio de la universidad

Universidad Fidélitas. Material de estudio de JavaScript Avanzado y Frameworks Frontend de los módulos 2, 3 y 4.

Gómez Delgado, J. (2023). El desarrollo web desde el entorno cliente: Una visión Full Stack Developer. ESIC Editorial.

*** Documentación técnica

React: https://es.react.dev/learn
Vite: https://vite.dev/guide/
Vitest: https://vitest.dev/guide/
React Testing Library: https://testing-library.com/
JSONPlaceholder: https://jsonplaceholder.typicode.com/
Netlify: https://docs.netlify.com/

** Autor

Marco Calderón Fonseca.

** Video de presentación

En el siguiente video se muestra el funcionamiento
de TaskFlow S4, las mejoras realizadas, las pruebas
automatizadas y la publicación final en Netlify.
https://drive.google.com/file/d/1y4JwQKDOhSJgWt9ipIKO1JXiO_eNJjwJ/view?usp=sharing