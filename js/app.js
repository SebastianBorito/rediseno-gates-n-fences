/* Navegación entre pantallas.
   Cada pantalla del Figma es una <section data-pantalla="nombre"> en index.html.
   Para ir a una pantalla: un enlace <a href="#/nombre"> o, desde código, irA('nombre').
   La primera <section> es la pantalla de inicio. */

function pantallas() {
  return Array.from(document.querySelectorAll('section[data-pantalla]'));
}

// Lee el nombre de la pantalla desde la URL (#/nombre).
function pantallaDeLaUrl() {
  const nombre = location.hash.replace(/^#\/?/, '');
  const existe = pantallas().some(function (s) { return s.dataset.pantalla === nombre; });
  return existe ? nombre : pantallas()[0].dataset.pantalla;
}

// Muestra una pantalla y oculta las demás. Lleva el foco al título para lectores de pantalla.
function mostrar(nombre) {
  pantallas().forEach(function (s) {
    s.classList.toggle('activa', s.dataset.pantalla === nombre);
  });
  const titulo = document.querySelector('section[data-pantalla="' + nombre + '"] h2');
  if (titulo) {
    titulo.tabIndex = -1;
    titulo.focus();
  }
  window.scrollTo(0, 0);
  document.body.scrollTop = 0; // en la vista solo celular, el que se desplaza es el marco (body)
}

function irA(nombre) {
  location.hash = '#/' + nombre;
}

window.addEventListener('hashchange', function () { mostrar(pantallaDeLaUrl()); });
document.addEventListener('DOMContentLoaded', function () { mostrar(pantallaDeLaUrl()); });
