// Los libros de la lista (inventados)
const libros = ["El faro de papel", "Cuentos del patio", "La ruta del tren", "Mapa de lluvia"];

const lista = document.getElementById("lista");
const mensaje = document.getElementById("mensaje");

// Crea un elemento de la lista por cada libro
for (const libro of libros) {
  const elemento = document.createElement("li");
  elemento.textContent = libro;
  lista.appendChild(elemento);
}

function contarLibros() {
  mensaje.textContent = `Tienes ${libros.length} libros por leer.`;
}

document.getElementById("boton-contar").addEventListener("click", contarLibros);
