// ===============================
// 🔵 NAV BLOB PERSONALIZADO
// ===============================

// Seleccionamos todos los botones de la barra de navegación
const links = document.querySelectorAll(".navpersonalizado-btn");
// Seleccionamos el "blob" (el elemento que se moverá a lo largo de la barra de navegación)
const blob = document.getElementById("navpersonalizado-blob");
// Seleccionamos el contenedor de la barra de navegación
const nav = document.querySelector(".navpersonalizado-container");
// Variable para almacenar la última posición del blob
let lastLeft = 0;

// Función para mover el blob hacia el enlace seleccionado
function moveBlobToLink(link) {
  const rect = link.getBoundingClientRect(); // Obtenemos las coordenadas del enlace
  const navRect = nav.getBoundingClientRect(); // Obtenemos las coordenadas del contenedor
  const offsetLeft = rect.left - navRect.left; // Calculamos la distancia desde el borde izquierdo
  const goingRight = offsetLeft > lastLeft; // Verificamos si el blob debe ir hacia la derecha
  blob.style.transformOrigin = goingRight ? "left center" : "right center"; // Ajustamos la dirección del movimiento
  blob.style.transition = "transform 0.6s cubic-bezier(0.42, 0, 0.58, 1), left 0.6s cubic-bezier(0.42, 0, 0.58, 1), width 0.3s ease"; // Definimos las transiciones
  blob.style.transform = "scaleX(2.8)"; // Agrandamos el blob temporalmente para un efecto visual
  setTimeout(() => {
    blob.style.transition = "transform 0.9s cubic-bezier(0.25, 1, 0.5, 1), left 0.7s cubic-bezier(0.25, 1, 0.5, 1), width 0.3s ease"; // Transición más lenta para el ajuste final
    blob.style.width = rect.width + "px"; // Ajustamos el ancho del blob al del enlace
    blob.style.left = offsetLeft + "px"; // Posicionamos el blob en el lugar correcto
    blob.style.transform = "scaleX(1)"; // Volvemos a su tamaño original
  }, 400); // Este tiempo debe coincidir con la duración de la transición CSS
  lastLeft = offsetLeft; // Actualizamos la última posición del blob
}

// Función para crear el efecto de "ripple" al hacer clic en un enlace
function createRipple(e) {
  const link = e.currentTarget;
  const ripple = document.createElement("span"); // Creamos un nuevo elemento para el ripple
  ripple.classList.add("ripple"); // Le asignamos la clase 'ripple' para el estilo
  const rect = link.getBoundingClientRect(); // Obtenemos las coordenadas del enlace
  const size = Math.max(rect.width, rect.height); // Calculamos el tamaño del ripple
  ripple.style.width = ripple.style.height = size + "px"; // Establecemos el tamaño
  ripple.style.left = (e.clientX - rect.left - size / 2) + "px"; // Posicionamos el ripple en X
  ripple.style.top = (e.clientY - rect.top - size / 2) + "px"; // Posicionamos el ripple en Y
  link.appendChild(ripple); // Lo agregamos al enlace
  ripple.addEventListener("animationend", () => ripple.remove()); // Quitamos el ripple después de la animación
}

// Agregamos el evento de clic a cada enlace
links.forEach(link => {
  link.addEventListener("click", (e) => {
    createRipple(e); // Creamos el ripple al hacer clic
    links.forEach(l => l.classList.remove("active")); // Quitamos la clase 'active' de todos los enlaces
    link.classList.add("active"); // Agregamos la clase 'active' al enlace clickeado
    moveBlobToLink(link); // Movemos el blob al enlace clickeado
  });
});

// Al cargar la página, resaltar el enlace que corresponde a la página actual
window.addEventListener("load", () => {
  const currentPage = location.pathname.split("/").pop(); // Obtenemos el nombre de la página actual
  const activeLink = [...links].find(link => link.getAttribute("href") === currentPage); // Buscamos el enlace correspondiente
  if (activeLink) {
    activeLink.classList.add("active"); // Le asignamos la clase 'active'
    moveBlobToLink(activeLink); // Movemos el blob al enlace correspondiente
  }
});

// Al redimensionar la ventana, volvemos a ajustar la posición del blob
window.addEventListener("resize", () => {
  const active = document.querySelector(".navpersonalizado-btn.active");
  if (active) moveBlobToLink(active); // Volvemos a mover el blob al enlace activo
});

// ===============================
// 🟣 SCROLLSPY MENÚ LATERAL
// ===============================

// Seleccionamos los elementos del menú lateral
const sideNavItems = document.querySelectorAll('.nav-item');

// Función para activar el scrollspy (resaltar el menú conforme se hace scroll)
function activateScrollSpy() {
  const scrollPos = window.scrollY + window.innerHeight / 3; // Obtenemos la posición del scroll
  sideNavItems.forEach(item => {
    const target = document.getElementById(item.dataset.target); // Obtenemos el objetivo de cada ítem
    if (target && scrollPos >= target.offsetTop && scrollPos < target.offsetTop + target.offsetHeight) {
      sideNavItems.forEach(i => i.classList.remove('active')); // Desactivamos todos los ítems
      item.classList.add('active'); // Activamos el ítem correspondiente
    }
  });
}

// Ejecutamos la función de scrollspy al hacer scroll y al cargar la página
document.addEventListener('scroll', activateScrollSpy);
window.addEventListener('load', activateScrollSpy);

// ===============================
// 🟡 EXPLORAR – CARRUSEL DE CANCIONES
// ===============================

// Cargamos las canciones desde el archivo JSON y mostramos un carrusel
$(function () {
  $.getJSON('assets/json/canciones-album.json', function (data) {
    const $contenedor = $("#contenedor-explorar").empty(); // Limpiamos el contenedor

    // Iteramos sobre los grupos de canciones
    $.each(data.explorar, function (index, grupo) {
      const slideActivo = index === 0 ? "active" : ""; // El primer grupo será el activo
      let cardsHTML = "";

      // Iteramos sobre las canciones en el grupo
      $.each(grupo, function (_, id) {
        const c = data.canciones[id];
        cardsHTML += `
          <div class="col-10 col-md-4">
            <div class="blur-card song-card">
              <div class="song-thumb">
                <img src="${c.imagen}" alt="${c.album}">
              </div>
              <div class="song-info">
                <h5 class="song-title">${c.titulo}</h5>
                <div class="song-meta">
                  <span class="duration">${c.duracion}</span>
                  <span class="album">${c.album}</span>
                </div>
              </div>
            </div>
          </div>`;
      });

      // Agregamos el grupo al carrusel
      $contenedor.append(`
        <div class="carousel-item ${slideActivo}">
          <div class="row justify-content-center g-4">
            ${cardsHTML}
          </div>
        </div>`);
    });
  });
});

// ===============================
// 🟠 CANCIONES MÁS POPULARES
// ===============================

// Cargamos las canciones más populares desde el archivo JSON
$(function () {
  $.getJSON('assets/json/canciones-album.json', function (data) {
    const $contenedor = $("#contenedor-canciones").empty();
    const ids = ["gods-plan", "rich-flex", "one-dance"]; // IDs de las canciones más populares

    // Iteramos sobre los IDs de las canciones populares
    $.each(ids, function (_, id) {
      const c = data.canciones[id];
      $contenedor.append(`
        <div class="track-item">
          <div class="track-left">
            <img src="${c.imagen}" alt="${c.album}" class="track-img">
            <div class="track-info">
              <div class="track-title">${c.titulo}</div>
              <div class="track-meta">Drake • ${c.album}</div>
            </div>
          </div>
          <div class="track-right">
            <span class="track-duration">${c.duracion}</span>
            <i class="bi bi-heart"></i>
            <i class="bi bi-three-dots"></i>
          </div>
        </div>`);
    });
  });
});

// ===============================
// 🔴 ÁLBUMES DESTACADOS (CARRUSEL DOBLE)
// ===============================

// Cargamos los álbumes destacados desde el archivo JSON
$(function () {
  $.getJSON('assets/json/canciones-album.json', function (data) {
    const albumes = Object.values(data.albumes);
    const $contenedor = $("#contenedor-albumes").empty();

    // Mostramos los álbumes en un carrusel doble
    for (let i = 0; i < albumes.length; i += 2) {
      const activo = i === 0 ? "active" : "";
      const a1 = albumes[i];
      const a2 = albumes[i + 1];

      const card1 = crearAlbum(a1, "me-4");
      const card2 = a2 ? crearAlbum(a2, "ms-4") : "";

      $contenedor.append(`
        <div class="carousel-item ${activo}">
          <div class="d-flex justify-content-center gap-5">
            ${card1}
            ${card2}
          </div>
        </div>`);
    }

    // Función para crear la tarjeta de un álbum
    function crearAlbum(album, margin) {
      return `
        <div class="card-wrapper ${margin}">
          <img src="assets/img/vinilo-removebg-preview.png" alt="Vinilo" class="vinilo">
          <div class="album-card position-relative">
            <img src="${album.imagen}" alt="${album.titulo}" class="cover">
            <div class="album-info minimal">
              <h5>${album.titulo}</h5>
              <p>${album.anio} • ${album.certificacion}</p>
            </div>
          </div>
        </div>`;
    }
  });
});

// ===============================
// 🟢 PLAYLISTS DINÁMICAS
// ===============================

// Cargamos las playlists dinámicas desde el archivo JSON
$(function () {
  $.getJSON("assets/json/canciones-album.json", function (data) {
    const playlists = data.playlists;
    const $grid = $(".playlist-grid").empty();

    // Iteramos sobre las playlists y mostramos su contenido
    $.each(playlists, function (_, playlist) {
      let cancionesHTML = "";
      $.each(playlist.canciones, function (i, cancion) {
        cancionesHTML += `<li>${i + 1}. ${cancion[0]} <span>${cancion[1]}</span></li>`;
      });

      const card = `
        <div class="card-modern">
          <img src="${playlist.imagen}" alt="${playlist.titulo}" class="cover">
          <div class="info">
            <h5>${playlist.titulo}</h5>
            <p>por ${playlist.autor}</p>
          </div>
          <button class="btn btn-spotify btn-modern">Ver canciones</button>
          <div class="tracks" style="display: none;">
            <ul>${cancionesHTML}</ul>
          </div>
        </div>`;
      $grid.append(card);
    });

    // Al hacer clic en el botón 'Ver canciones', mostramos u ocultamos la lista de canciones
    $grid.on("click", ".btn-modern", function () {
      const $tracks = $(this).siblings(".tracks");
      $tracks.slideToggle(200);
    });
  });
});
