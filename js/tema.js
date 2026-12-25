// ============================================================
// TEMA CLARO / OSCURO
// El tema inicial lo aplica el script del <head> (para evitar parpadeos).
// Aquí solo se gestiona el botón y la animación circular al cambiar.
// ============================================================

const botonTema = document.getElementById('boton-tema');
const metaColorTema = document.querySelector('meta[name="theme-color"]');

function obtenerTemaActual() {
  return document.documentElement.getAttribute('data-bs-theme');
}

// Actualiza el texto del botón (para lectores de pantalla) y el color de la barra del navegador en móvil.
function actualizarBotonTema(tema) {
  if (tema === 'dark') {
    botonTema.setAttribute('aria-label', 'Cambiar a tema claro');
    metaColorTema.setAttribute('content', '#0a0c10');
  } else {
    botonTema.setAttribute('aria-label', 'Cambiar a tema oscuro');
    metaColorTema.setAttribute('content', '#f6f6f3');
  }
}

function aplicarTema(tema) {
  document.documentElement.setAttribute('data-bs-theme', tema);
  localStorage.setItem('tema', tema);
  actualizarBotonTema(tema);
}

function cambiarTema() {
  let temaNuevo = 'dark';
  if (obtenerTemaActual() === 'dark') {
    temaNuevo = 'light';
  }

  // Sin View Transitions o con animaciones reducidas: cambio directo, sin animación.
  const navegadorSinTransiciones = !('startViewTransition' in document);
  const animacionesReducidas = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (navegadorSinTransiciones || animacionesReducidas) {
    aplicarTema(temaNuevo);
    return;
  }

  // El círculo nace en el centro del botón.
  const rectanguloBoton = botonTema.getBoundingClientRect();
  const x = rectanguloBoton.left + rectanguloBoton.width / 2;
  const y = rectanguloBoton.top + rectanguloBoton.height / 2;

  // Radio necesario para cubrir hasta la esquina más lejana de la pantalla.
  const distanciaHorizontal = Math.max(x, window.innerWidth - x);
  const distanciaVertical = Math.max(y, window.innerHeight - y);
  const radioFinal = Math.hypot(distanciaHorizontal, distanciaVertical);

  // Esta clase desactiva el fundido por defecto de View Transitions (ver styles.css).
  document.documentElement.classList.add('cambiando-tema');

  const transicion = document.startViewTransition(function () {
    aplicarTema(temaNuevo);
  });

  transicion.ready.then(function () {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${radioFinal}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 650,
        easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
        pseudoElement: '::view-transition-new(root)',
      }
    );
  });

  transicion.finished.then(function () {
    document.documentElement.classList.remove('cambiando-tema');
  });
}

actualizarBotonTema(obtenerTemaActual());
botonTema.addEventListener('click', cambiarTema);
