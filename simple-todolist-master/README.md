# Mi Lista de Tareas

## Descripción del proyecto

Mi Lista de Tareas es una aplicación web desarrollada a partir del proyecto original Simple To-Do List, que permite agregar, administrar y eliminar actividades de manera sencilla.

El proyecto fue modificado utilizando HTML5, CSS3, JavaScript y jQuery, incorporando mejoras visuales, traducción completa al español y nuevas funcionalidades.

## Tecnologías utilizadas

- **HTML5:** estructura y organización semántica del contenido.
- **CSS3:** diseño visual, estilos y adaptación responsive.
- **JavaScript:** lógica y funcionamiento de la aplicación.
- **jQuery:** manipulación del DOM y gestión de eventos.
- **LocalStorage:** almacenamiento de las tareas en el navegador.

## Modificaciones realizadas

### 1. Traducción al español
Se tradujeron los textos visibles de la aplicación, incluyendo títulos, etiquetas, botones, mensajes y textos de ayuda.

### 2. Modificación del HTML
Se mejoró la estructura del documento mediante etiquetas semánticas de HTML5:

- header
- main
- section
- footer

También se reorganizaron los elementos del formulario y de la lista de tareas.

### 3. Mejoras visuales con CSS
Se implementó un nuevo diseño que incluye:

- Variables CSS para mantener una paleta de colores uniforme.
- Tipografía consistente.
- Diseño responsive para dispositivos móviles.
- Efectos visuales en botones y campos de entrada.
- Mejor organización y presentación de las tareas.

### 4. Mejoras funcionales con jQuery y JavaScript
Se incorporaron las siguientes funcionalidades:

- Validación para evitar tareas vacías.
- Almacenamiento automático de tareas mediante LocalStorage.
- Contador de tareas registradas y pendientes.
- Opción para marcar tareas como completadas y recuperar su estado.
- Eliminación individual de tareas.
- Confirmación antes de eliminar todas las tareas.
- Recuperación automática de las tareas al volver a abrir la aplicación.

## Estructura del proyecto

```text
simple-todolist/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── img/
    └── prod.png
```

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto.
3. Ejecutar el archivo `index.html` en un navegador web.
4. Comenzar a agregar y administrar tareas.

Se requiere conexión a Internet para cargar las librerías externas de jQuery.

## Proyecto original

Repositorio utilizado como base:

https://github.com/ahmnouira/simple-todolist



Proyecto académico desarrollado para la materia correspondiente, con el objetivo de aplicar conocimientos de HTML5, CSS3, JavaScript y jQuery.


## Dificultades encontradas

- Entender la estructura del código original antes de modificarlo. Se resolvió revisando cada archivo por separado y probando los cambios poco a poco.
- Evitar que las tareas se perdieran al recargar la página. Se resolvió guardándolas con localStorage.
- Adaptar el diseño a pantallas pequeñas. Se resolvió usando media queries.

## Versión de jQuery

jQuery 3.7.1 (cargado desde la CDN de Google).

## Autor

Andrés Vélez Ardaya
