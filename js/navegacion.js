// ============================================================
// NAVEGACIÓN
// 1. Fondo de la barra al hacer scroll
// 2. Menú hamburguesa en móvil
// 3. Enlace activo según la sección visible
// ============================================================

const barraNavegacion = document.getElementById('barra-navegacion');
const botonMenu = document.getElementById('boton-menu');
const menu = document.getElementById('menu');
const enlacesMenu = menu.querySelectorAll('a');
const secciones = document.querySelectorAll('main section[id]');


// ---------- 1. Fondo de la barra al hacer scroll ----------

// En lo alto de la página la barra es transparente; al bajar, gana fondo y borde.
function actualizarFondoBarra() {
  if (window.scrollY > 10) {
    barraNavegacion.classList.add('con-fondo');
  } else {
    barraNavegacion.classList.remove('con-fondo');
  }
}

window.addEventListener('scroll', actualizarFondoBarra, { passive: true });
actualizarFondoBarra();


// ---------- 2. Menú hamburguesa ----------

function abrirMenu() {
  document.documentElement.classList.add('menu-abierto');
  botonMenu.setAttribute('aria-expanded', 'true');
  botonMenu.setAttribute('aria-label', 'Cerrar menú');
}

function cerrarMenu() {
  document.documentElement.classList.remove('menu-abierto');
  botonMenu.setAttribute('aria-expanded', 'false');
  botonMenu.setAttribute('aria-label', 'Abrir menú');
}

function alternarMenu() {
  if (document.documentElement.classList.contains('menu-abierto')) {
    cerrarMenu();
  } else {
    abrirMenu();
  }
}

botonMenu.addEventListener('click', alternarMenu);

// Al elegir una sección, el menú se cierra.
for (const enlace of enlacesMenu) {
  enlace.addEventListener('click', cerrarMenu);
}

// La tecla Escape también cierra el menú.
document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape') {
    cerrarMenu();
  }
});


// ---------- 3. Enlace activo ----------

function marcarEnlaceActivo(idSeccion) {
  for (const enlace of enlacesMenu) {
    if (enlace.getAttribute('href') === '#' + idSeccion) {
      enlace.classList.add('activo');
      enlace.setAttribute('aria-current', 'true');
    } else {
      enlace.classList.remove('activo');
      enlace.removeAttribute('aria-current');
    }
  }
}

// La sección "activa" es la que cruza una franja estrecha en el centro de la pantalla.
const observadorSecciones = new IntersectionObserver(function (entradas) {
  for (const entrada of entradas) {
    if (entrada.isIntersecting) {
      marcarEnlaceActivo(entrada.target.id);
    }
  }
}, { rootMargin: '-45% 0px -50% 0px' });

for (const seccion of secciones) {
  observadorSecciones.observe(seccion);
}
