// ============================================================
// ANIMACIONES
// 1. Intro con el nombre (la animación es 100% CSS)
// 2. Aparición de elementos al hacer scroll
// 3. Luz que sigue al ratón en las tarjetas
// ============================================================


// ---------- 1. Intro ----------

const intro = document.getElementById('intro');

// Se marca la intro como terminada y se quita del documento.
// Puede llamarse dos veces (fin de la animación y temporizador de seguridad) sin problema.
function terminarIntro() {
  document.documentElement.classList.add('intro-terminada');
  intro.remove();
}

// El script del <head> añade la clase "con-intro" solo si hay que mostrarla.
if (document.documentElement.classList.contains('con-intro')) {
  sessionStorage.setItem('introVista', 'si');

  // La intro termina cuando acaba su animación de salida (la "cortina").
  intro.addEventListener('animationend', function (evento) {
    if (evento.target === intro) {
      terminarIntro();
    }
  });

  // Por seguridad: si la animación no llegara a terminar, la página no se queda bloqueada.
  setTimeout(terminarIntro, 2500);
} else {
  intro.remove();
}


// ---------- 2. Aparición al hacer scroll ----------

// Cada elemento con la clase "revelar" aparece (clase "visible") la primera vez que entra en pantalla.
const elementosRevelar = document.querySelectorAll('.revelar');

const observadorRevelar = new IntersectionObserver(function (entradas) {
  for (const entrada of entradas) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visible');
      observadorRevelar.unobserve(entrada.target);
    }
  }
}, { threshold: 0.15 });

for (const elemento of elementosRevelar) {
  observadorRevelar.observe(elemento);
}


// ---------- 3. Luz que sigue al ratón ----------

// Guarda la posición del ratón dentro de la tarjeta en las variables CSS --x y --y.
// El degradado de luz se pinta en styles.css usando esas variables.
function moverLuz(evento) {
  const tarjeta = evento.currentTarget;
  const rectangulo = tarjeta.getBoundingClientRect();
  const x = evento.clientX - rectangulo.left;
  const y = evento.clientY - rectangulo.top;
  tarjeta.style.setProperty('--x', x + 'px');
  tarjeta.style.setProperty('--y', y + 'px');
}

// Solo en dispositivos con ratón (en pantallas táctiles no tiene sentido).
const tieneRaton = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (tieneRaton) {
  const tarjetasConLuz = document.querySelectorAll('.con-luz');
  for (const tarjeta of tarjetasConLuz) {
    tarjeta.addEventListener('pointermove', moverLuz);
  }
}
