# Ejercicio M5AE5-ABP4
### Autor: Gonzalo Román R.
### Repositorio: https://github.com/GRomanD3v/Ejercicio-M5AE5-ABP4.git
---
### Proyecto: Feriados de Chile 
Este proyecto es un sitio web simple que muestra los feriados de Chile para el año actual, consumiendo una API pública y utilizando las tecnologías de Bootstrap y jQuery para su desarrollo.

--- 
### Requisitos
El proyecto cumple con los siguientes requisitos:

1. Estructura del Proyecto: Se organizan los archivos en una estructura lógica y estándar.

2. Consumo de API: Se utiliza JavaScript (jQuery) para consumir la API de feriados.

3. Visualización de Datos: Los datos obtenidos del JSON de la API se renderizan en una tabla HTML dinámica.

4. Estilización: Se utiliza la librería CSS de Bootstrap para una presentación responsive y moderna.

---

### Tecnologías Utilizadas
- HTML5: Estructura base del sitio web.

- CSS3: Estilos personalizados.

- Bootstrap 5: Framework CSS para el diseño.

- JavaScript (jQuery): Lenguaje de programación para la lógica y consumo de la API.

---

### Estructura de Archivos
```.
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── script.js
├── index.html
└── README.md
```
- index.html: Es el archivo principal que contiene la estructura del sitio.

- assets/js/script.js: Contiene el código JavaScript encargado de consumir la API y manipular el DOM.

- assets/css/styles.css: Hoja de estilos para personalizaciones CSS.

---
### Consumo de la API
La lógica principal reside en el archivo script.js. A continuación, se detalla el proceso:

### 1. Se carga jQuery: 
La librería jQuery se enlaza en el archivo index.html a través de un CDN, asegurando que esté disponible antes de ejecutar nuestro script.

```HTML

<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script src="assets/js/script.js"></script>

```
### 2. Petición AJAX: 
Dentro de script.js, se usa la función $.ajax() de jQuery para realizar una petición GET a la URL de la API: https://api.boostr.cl/feriados/en.json.

```JavaScript

$.ajax({
    url: apiURL,
    type: 'GET',
    dataType: 'json',
    // ...
});
```
Esto permite consumir los datos de manera asíncrona sin recargar la página.

### 3. Manejo de la Respuesta (JSON):

- Si la petición es exitosa, se ejecuta la función success.

- Se recibe un objeto JSON con una estructura que contiene un array llamado data.

- El código verifica si response.status es "success" y si response.data contiene elementos.

### 4. Renderizado en la Tabla:

- Se utiliza el método $.each() de jQuery para iterar sobre cada objeto de feriado dentro del array data.

- Por cada feriado, se crea una nueva fila (```<tr>```) de la tabla con los datos correspondientes (date, title, type e inalienable).

- Finalmente, la fila se inserta en el tbody de la tabla HTML ($('#holidays-body').append(row);).

---

### Uso:
1. Clona o descarga el proyecto.

2. Abre el archivo index.html en tu navegador web de preferencia (Chrome, Firefox, Edge, etc.).

3. El navegador ejecutará automáticamente el código JavaScript, que hará la petición a la API y mostrará los feriados en la tabla. No se requiere un servidor local para este ejercicio, ya que se está consumiendo una API externa a través de una petición AJAX.