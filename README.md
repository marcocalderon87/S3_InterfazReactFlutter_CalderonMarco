* TaskFlow S3 - Interfaz funcional con React

** Descripción

TaskFlow S3 es una aplicación web que permite consultar tareas desde una API externa, mostrar su información y filtrarlas según su estado.

El proyecto cuenta con una pantalla principal y una pantalla de tareas, utilizando los conocimientos estudiados sobre React, componentes, estado y consumo de APIs.

** Tecnologías utilizadas

React
JavaScript
JSX
HTML5
CSS3
Vite
React Router
Fetch API
Git y GitHub

** API utilizada

Nombre: JSONPlaceholder.
URL base:
https://jsonplaceholder.typicode.com/
Endpoint utilizado:
https://jsonplaceholder.typicode.com/users/1/todos

** Instalación y ejecución

1- Descargar el repositorio.
2- Abrir la carpeta del proyecto en Visual Studio Code.
3- Tener instalado Node.js y npm.
4- Ejecutar el comando npm install.
5- Ejecutar el comando npm run dev.
6- Abrir la dirección que aparece en la terminal.
Se requiere conexión a Internet para consultar los datos de la API.

** Estructura del proyecto

main.jsx: inicio de la aplicación React.
App.jsx: integración de los componentes y las rutas.
components: componentes reutilizables.
pages: pantallas de Inicio y Mis tareas.
services: funciones para consultar la API.
App.css: diseño y estilos responsivos.

** Navegación

La aplicación utiliza React Router para navegar entre la pantalla de Inicio y la pantalla de Mis tareas sin recargar completamente la página.

** Manejo del estado

Se utiliza useState para guardar las tareas, el filtro seleccionado, los estados de carga, los errores y el control de actualización de los datos.

También se utiliza useEffect para consultar la API cuando se ingresa a la pantalla de tareas o se solicita una actualización.

** Integración de la API

La aplicación utiliza Fetch y async/await para consultar las tareas de JSONPlaceholder.

Los datos recibidos se procesan mediante filter, map y reduce para mostrar el listado y calcular los contadores.

** Decisiones técnicas

Se seleccionó React porque permite continuar utilizando JavaScript y los conocimientos estudiados durante las semanas anteriores.

Se utiliza Fetch porque no necesita una librería adicional para realizar las consultas a la API.

La aplicación se divide en componentes y páginas para facilitar la organización del código y su mantenimiento.

** Pruebas de funcionamiento

Realicé diferentes pruebas para comprobar el funcionamiento de la aplicación. Verifiqué que la navegación entre las dos páginas funcionara correctamente, que los datos se cargaran desde la API y que los filtros y contadores mostraran la información correspondiente. También revisé el manejo de errores y la adaptación de la interfaz a diferentes tamaños de pantalla. Todas las pruebas realizadas funcionaron correctamente y se obtuvieron los resultados esperados.

** Reflexión personal

Durante el desarrollo de este proyecto aprendí a utilizar React, crear componentes reutilizables, manejar props y estados, consumir información desde una API y realizar la navegación entre páginas. Una de las principales dificultades fue comprender cómo organizar y conectar los componentes, ya que es una forma diferente de trabajar con JavaScript. Sin embargo, realizando el proyecto paso a paso y haciendo diferentes pruebas, logré comprender mejor su funcionamiento y completar la aplicación correctamente.

** Referencias

*** Material de estudio de la universidad

Universidad Fidélitas. Material de estudio de los módulos 2, 3 y 4 de JavaScript Avanzado y Frameworks Frontend.

Fernández Casado, P. E. (2023). Creación de componentes en JavaScript: curso práctico (1.ª ed.). RA-MA Editorial. Capítulo 11.

Santana Roldán, C. (2020). Ejercicios prácticos con React. Marcombo. Capítulo 2: creación de componentes, organización de aplicaciones, estilos CSS, uso de props, manejo del estado local y componentes funcionales.

*** Documentación técnica

React. Documentación oficial.
https://es.react.dev/learn

React Router. Documentación oficial.
https://reactrouter.com/

Vite. Documentación oficial.
https://vite.dev/guide/

JSONPlaceholder. Documentación de la API.
https://jsonplaceholder.typicode.com/guide/

** Autor

Marco Calderón Fonseca.