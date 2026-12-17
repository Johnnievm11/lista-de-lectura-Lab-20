# Mi lista de lectura

Aplicación web estática para mostrar una lista de libros pendientes de lectura y consultar cuántos libros contiene.

## Funcionalidades

- Muestra una lista de próximas lecturas.
- Permite contar los libros pendientes mediante un botón.
- Interfaz sencilla y adaptable a distintos tamaños de pantalla.
- No requiere dependencias ni proceso de compilación.

## Tecnologías

- HTML5
- CSS3
- JavaScript

## Estructura del proyecto

```text
lista-de-lectura/
├── index.html          # Página principal
├── css/
│   └── estilos.css     # Estilos de la aplicación
├── js/
│   └── app.js          # Lista de libros e interacción
└── README.md           # Documentación del proyecto
```

## Uso

1. Clona o descarga este repositorio.
2. Abre el archivo `index.html` en un navegador web.
3. Pulsa **Contar libros** para ver la cantidad de lecturas pendientes.

También puedes iniciar un servidor local desde la carpeta del proyecto. Por ejemplo, con Visual Studio Code puedes utilizar una extensión como **Live Server**.

## Personalizar la lista

Edita el arreglo `libros` en [`js/app.js`](js/app.js) y agrega, elimina o cambia los títulos que quieras leer:

```javascript
const libros = ["El faro de papel", "Cuentos del patio"];
```

## Licencia

Este proyecto es de uso educativo y personal.

## Ver el sitio publicado
https://johnnievm11.github.io/lista-de-lectura-Lab-20/

Usa tu dirección real. Empieza desde main.