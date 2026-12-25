// ============================================================
// VENTANA DE DEMO
// Una sola ventana (<dialog>) para todos los videos.
// Cada botón con la clase "boton-demo" indica en sus atributos data-* qué video abrir:
//   data-video       ruta del video
//   data-titulo      título que se muestra en la ventana
//   data-proporcion  ancho / alto del video (evita saltos y recortes)
//   data-miniatura   id de la miniatura desde la que "crece" la ventana
// ============================================================

const ventanaDemo = document.getElementById('ventana-demo');
const tituloDemo = document.getElementById('titulo-demo');
const contenedorVideo = document.getElementById('contenedor-video');
const videoDemo = document.getElementById('video-demo');
const botonCerrarDemo = document.getElementById('cerrar-demo');
const botonesDemo = document.querySelectorAll('.boton-demo');

// Miniatura del video abierto: se necesita al cerrar para que la ventana "vuelva" a ella.
let miniaturaAbierta = null;

// Mientras dura una animación se ignoran nuevos clics para no mezclar transiciones.
let ventanaAnimando = false;


// La animación de "crecer" solo se usa si el navegador la soporta,
// el usuario no pidió reducir animaciones y la miniatura está a la vista.
function puedeAnimarDesde(miniatura) {
  if (!('startViewTransition' in document)) {
    return false;
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  const rectangulo = miniatura.getBoundingClientRect();
  const estaEnPantalla = rectangulo.bottom > 0 && rectangulo.top < window.innerHeight;
  return estaEnPantalla;
}

function cargarVideo(boton) {
  tituloDemo.textContent = boton.dataset.titulo;
  contenedorVideo.style.aspectRatio = boton.dataset.proporcion;
  videoDemo.src = boton.dataset.video;
}

// Deja el video vacío para que no siga ocupando memoria.
function vaciarVideo() {
  videoDemo.pause();
  videoDemo.removeAttribute('src');
  videoDemo.load();
}


function abrirDemo(boton) {
  if (ventanaDemo.open || ventanaAnimando) {
    return;
  }

  cargarVideo(boton);
  miniaturaAbierta = document.getElementById(boton.dataset.miniatura);

  // Caso simple: se abre con un fundido CSS.
  if (!puedeAnimarDesde(miniaturaAbierta)) {
    ventanaDemo.classList.add('con-fundido');
    ventanaDemo.showModal();
    videoDemo.play();
    return;
  }

  // Caso animado: la miniatura y el contenedor del video comparten el mismo
  // view-transition-name, así el navegador anima uno convirtiéndose en el otro.
  ventanaAnimando = true;
  miniaturaAbierta.style.viewTransitionName = 'video-demo';

  const transicion = document.startViewTransition(function () {
    miniaturaAbierta.style.viewTransitionName = '';
    contenedorVideo.style.viewTransitionName = 'video-demo';
    ventanaDemo.showModal();
  });

  transicion.finished.then(function () {
    contenedorVideo.style.viewTransitionName = '';
    ventanaAnimando = false;
    videoDemo.play();
  });
}


function cerrarDemo() {
  if (!ventanaDemo.open || ventanaAnimando) {
    return;
  }

  videoDemo.pause();

  // Caso simple: se cierra sin animación.
  if (!puedeAnimarDesde(miniaturaAbierta)) {
    ventanaDemo.close();
    ventanaDemo.classList.remove('con-fundido');
    vaciarVideo();
    return;
  }

  // Caso animado: lo inverso a abrir, la ventana "vuelve" a la miniatura.
  ventanaAnimando = true;
  contenedorVideo.style.viewTransitionName = 'video-demo';

  const transicion = document.startViewTransition(function () {
    contenedorVideo.style.viewTransitionName = '';
    ventanaDemo.close();
    miniaturaAbierta.style.viewTransitionName = 'video-demo';
  });

  transicion.finished.then(function () {
    miniaturaAbierta.style.viewTransitionName = '';
    ventanaAnimando = false;
    vaciarVideo();
  });
}


// ---------- Eventos ----------

for (const boton of botonesDemo) {
  boton.addEventListener('click', function () {
    abrirDemo(boton);
  });
}

botonCerrarDemo.addEventListener('click', cerrarDemo);

// Clic en el fondo oscuro: el clic llega al propio <dialog>, no a su contenido.
ventanaDemo.addEventListener('click', function (evento) {
  if (evento.target === ventanaDemo) {
    cerrarDemo();
  }
});

// Tecla Escape: se evita el cierre automático del navegador para usar nuestra animación.
ventanaDemo.addEventListener('cancel', function (evento) {
  evento.preventDefault();
  cerrarDemo();
});
