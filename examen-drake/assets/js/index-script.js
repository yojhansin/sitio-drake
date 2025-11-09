// Objeto //
const canciones = {
  "In My Feelings": {
    album: "Scorpion",
    lanzamiento: "29 de junio de 2018",
    productores: 'TrapMoneyBenny, BlaqNmilD, Noah "40" Shebib',
    logro: "Número 1 en Billboard Hot 100 por 10 semanas",
    imagen: "assets/img/scorpion.jpg"
  },
  "God's Plan": {
    album: "Scary Hours",
    lanzamiento: "19 de enero de 2018",
    productores: "Cardo, Yung Exclusive, Boi-1da",
    logro: "Más de 1.7B streams en Spotify",
    imagen: "assets/img/album/scorpion.jpg"
  },
  "One Dance": {
    album: "Views",
    lanzamiento: "5 de abril de 2016",
    productores: "Nineteen85, 40, Wizkid",
    logro: "Primera canción en alcanzar 1B streams en Spotify",
    imagen: "assets/img/album/views.jpg"
  },
  "Hotline Bling": {
    album: "Views",
    lanzamiento: "31 de julio de 2015",
    productores: "Nineteen85",
    logro: "Video viral con baile icónico",
    imagen: "assets/img/album/views.jpg"
  },
  "Passionfruit": {
    album: "More Life",
    lanzamiento: "28 de marzo de 2017",
    productores: "Nineteen85",
    logro: "Popular en TikTok",
    imagen: "assets/img/album/views.jpg"
  },
  "Started From the Bottom": {
    album: "Nothing Was the Same",
    lanzamiento: "6 de febrero de 2013",
    productores: "Mike Zombie",
    logro: "Icono de superación personal",
    imagen: "assets/img/album/nothing.jpg"
  }
};

// Seleccionamos todos los elementos <li> de la lista de canciones
const itemsCanciones = document.querySelectorAll(".lista-canciones li");

// Seleccionamos los elementos a actualizar dinámicamente
const card = document.getElementById("tarjeta-cancion");
const imagenFondo = document.getElementById("imagen-fondo");
const imagenPrincipal = document.getElementById("imagen-principal");

// Función para actualizar la información mostrada en la tarjeta
function actualizarTarjeta(nombre) {
  const data = canciones[nombre]; // Obtenemos los datos de la canción según su nombre

  // Aplicar efecto de salida para que se desvanezca antes de actualizar
  card.style.opacity = 0;
  imagenFondo.style.opacity = 0;
  imagenPrincipal.style.opacity = 0;

  setTimeout(() => {
    // Actualizar contenido de la tarjeta con nueva información de la canción
    card.innerHTML = `
      <h2 class="fs-4 mb-3"><span class="me-2">🎧</span>${nombre}</h2>
      <p><span class="etiqueta">Álbum:</span> ${data.album}</p>
      <p><span class="etiqueta">Lanzamiento:</span> ${data.lanzamiento}</p>
      <p><span class="etiqueta">Productores:</span> ${data.productores}</p>
      <p><span class="etiqueta">Logro:</span> ${data.logro}</p>
    `;

    // Actualizar las imágenes de fondo y principal con la imagen de la canción
    imagenFondo.src = data.imagen;
    imagenPrincipal.src = data.imagen;

    // Reiniciar opacidad después de un pequeño retraso para evitar parpadeo
    setTimeout(() => {
      card.style.opacity = 1;
      imagenFondo.style.opacity = 1;
      imagenPrincipal.style.opacity = 1;
    }, 5); // Este pequeño delay evita que se vea un parpadeo
  }, 500); // Este tiempo debe coincidir con la duración de la transición CSS para que todo quede suave
}

// Agregar un evento de click a cada elemento de la lista de canciones
itemsCanciones.forEach(item => {
  item.addEventListener("click", () => {
    // Eliminar clase 'active' de todas las canciones (para que solo se resalte la seleccionada)
    itemsCanciones.forEach(el => el.classList.remove("active"));

    // Agregar clase 'active' al elemento de la lista que fue clickeado
    item.classList.add("active");

    // Obtener el nombre de la canción desde el texto del item y actualizar la tarjeta
    const nombre = item.textContent.trim(); // Eliminar espacios extra
    if (canciones[nombre]) {
      actualizarTarjeta(nombre); // Si la canción existe, actualizar la tarjeta con su info
    }
  });
});
