$(document).ready(function() {
      // Realizamos un llamado AJAX para cargar el archivo JSON
      $.ajax({
        url: 'assets/json/blog-noticias.json',  // Ruta de tu archivo JSON
        type: 'GET',
        dataType: 'json',
        success: function(data) {
          // Cargar noticias
          let noticiasHTML = '';
          data.ultimasNoticias.forEach(function(noticia) {
            noticiasHTML += `
              <div class="col-md-6">
                <a href="${noticia.enlace}" class="text-decoration-none">
                  <div class="card h-100 bg-dark text-white">
                    <img src="${noticia.imagen}" alt="${noticia.titulo}" class="card-img-top object-fit-cover" style="height: 220px;">
                    <div class="card-body">
                      <h5 class="card-title">${noticia.titulo}</h5>
                      <p class="card-text">${noticia.descripcion}</p>
                      <small class="text-muted">${noticia.fecha}</small>
                    </div>
                  </div>
                </a>
              </div>
            `;
          });
          $('#noticias').html(noticiasHTML);

          // Cargar Polémicas
          let polemicasHTML = '';
          data.polemica.forEach(function(polemica) {
            polemicasHTML += `
              <div class="col-md-6">
                <a href="${polemica.enlace}" class="text-decoration-none">
                  <div class="card h-100 bg-dark text-white">
                    <img src="${polemica.imagen}" alt="${polemica.titulo}" class="card-img-top object-fit-cover" style="height: 220px;">
                    <div class="card-body">
                      <h5 class="card-title">${polemica.titulo}</h5>
                      <p class="card-text">${polemica.descripcion}</p>
                      <small class="text-muted">${polemica.fecha}</small>
                    </div>
                  </div>
                </a>
              </div>
            `;
          });
          $('#polémica').html(polemicasHTML);

          // Cargar Moda
          let modaHTML = '';
          data.moda.forEach(function(moda) {
            modaHTML += `
              <div class="col-md-6">
                <a href="${moda.enlace}" class="text-decoration-none">
                  <div class="card h-100 bg-light text-dark border-0">
                    <img src="${moda.imagen}" class="card-img-top object-fit-cover" alt="${moda.titulo}" style="height: 220px;">
                    <div class="card-body">
                      <h5 class="card-title">${moda.titulo}</h5>
                      <p class="card-text">${moda.descripcion}</p>
                    </div>
                  </div>
                </a>
              </div>
            `;
          });
          $('#moda-content').html(modaHTML);

          // Cargar Playlist
          let playlistHTML = '';
          data.playlist.forEach(function(playlist) {
            playlistHTML += `
              <li class="list-group-item bg-dark ps-0 border-0">
                <a href="${playlist.enlace}" class="text-white d-block py-2">
                  🎵 <strong>${playlist.titulo}</strong>: ${playlist.descripcion}
                </a>
              </li>
            `;
          });
          $('#playlist-content').html(playlistHTML);
        },
        error: function(err) {
          console.error('Error al cargar el archivo JSON:', err);
        }
      });
    });


    //scrip blog//

$(document).ready(function () {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  $.ajax({
    url: "assets/json/blog-noticias.json",
    method: "GET",
    dataType: "json",
    success: function (data) {
      // Buscar la noticia correspondiente en todas las categorías
      let noticia = null;
      Object.values(data).some(category => {
        noticia = category.find(n => n.id === id);
        return noticia !== undefined; // Si se encuentra la noticia, salir del ciclo
      });

      if (!noticia) {
        $("#noticia-detalle").html("<p class='lead'>Noticia no encontrada</p>");
        return;
      }

      // Insertar contenido principal
      const articuloHTML = `
        <!-- Imagen -->
        <div class="col-md-6">
          <img src="${noticia.imagen}" alt="${noticia.titulo}" class="img-fluid noticia-imagen mb-4 rounded">
        </div>

        <!-- Texto -->
        <div class="col-md-6">
          <h2 class="titulo-noticia">${noticia.titulo}</h2>
          <p class="fecha-noticia">Publicado el ${noticia.fecha || "Fecha no disponible"}</p>
          <div class="contenido-noticia">
            <p>${noticia.texto}</p>
            ${noticia.contenido ? noticia.contenido.map(p => `<p>${p}</p>`).join("") : ""}
          </div>
          <a href="blog.html" class="btn btn-outline-light mt-4 btn-sm">&larr; Volver al blog</a>
        </div>
      `;

      $("#noticia-detalle").html(articuloHTML);

      // Agrupar por categoría para encontrar noticias relacionadas
      const categorias = {};
      Object.values(data).forEach(category => {
        category.forEach(n => {
          const categoria = n.categoria.toLowerCase();
          if (!categorias[categoria]) {
            categorias[categoria] = [];
          }
          categorias[categoria].push(n);
        });
      });

      const relacionadas = Object.values(categorias)
        .flat()
        .filter(n => n.id !== id && n.categoria === noticia.categoria)
        .slice(0, 6); // Máximo 6 noticias relacionadas

      // Generar slides para el carrusel
      const carrusel = $("#carrusel-relacionadas");
      let slideIndex = 0;

      for (let i = 0; i < relacionadas.length; i += 3) {
        const grupo = relacionadas.slice(i, i + 3);
        const isActive = slideIndex === 0 ? "active" : "";

        const items = grupo.map(rel => `
          <div class="col-md-4">
            <a href="noticia.html?id=${rel.id}" class="text-decoration-none text-white">
              <div class="card bg-dark border border-light-subtle h-100">
                <img src="${rel.imagen}" class="card-img-top object-fit-cover" alt="${rel.titulo}" style="height: 180px;">
                <div class="card-body">
                  <h5 class="card-title fw-bold">${rel.titulo}</h5>
                  <p class="card-text">${rel.texto.substring(0, 80)}...</p>
                </div>
              </div>
            </a>
          </div>
        `).join("");

        carrusel.append(`
          <div class="carousel-item ${isActive}">
            <div class="row g-4">
              ${items}
            </div>
          </div>
        `);

        slideIndex++;
      }
    },
    error: function (err) {
      console.error("Error al cargar el JSON:", err);
    }
  });
});


//scrip blog-detalle//


$(document).ready(function () {
  // Obtener el 'id' de la noticia desde la URL
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  // Verificar que 'id' esté presente
  if (!id) {
    $("#noticia-detalle").html("<p class='lead'>No se ha especificado una noticia.</p>");
    return;
  }

  $.ajax({
    url: "assets/json/blog-noticias.json",  // Ruta del archivo JSON
    method: "GET",
    dataType: "json",
    success: function (data) {
      let noticia = null;
      Object.values(data).some(category => {
        noticia = category.find(n => n.id === id);  // Buscar noticia por 'id'
        return noticia !== undefined;  // Si la noticia se encuentra, se sale del ciclo
      });

      if (!noticia) {
        // Si no se encuentra la noticia, mostrar un mensaje
        $("#noticia-detalle").html("<p class='lead'>Noticia no encontrada</p>");
        return;
      }

      const articuloHTML = `
        <div class="col-md-6">
          <img src="${noticia.imagen}" alt="${noticia.titulo}" class="img-fluid noticia-imagen mb-4 rounded">
        </div>
        <div class="col-md-6">
          <h2 class="titulo-noticia">${noticia.titulo}</h2>
          <p class="fecha-noticia">Publicado el ${noticia.fecha || "Fecha no disponible"}</p>
          <div class="contenido-noticia">
            <p>${noticia.texto}</p>
            ${noticia.contenido ? noticia.contenido.map(p => `<p>${p}</p>`).join("") : ""}
          </div>
          <a href="blog.html" class="btn btn-outline-light mt-4 btn-sm">&larr; Volver al blog</a>
        </div>
      `;

      // Insertar el HTML generado en el contenedor
      $("#noticia-detalle").html(articuloHTML);

      // Carrusel de noticias relacionadas (código ya proporcionado antes)
      const carrusel = $("#carrusel-relacionadas");
      const categorias = {};
      Object.values(data).forEach(category => {
        category.forEach(n => {
          const categoria = n.categoria.toLowerCase();
          if (!categorias[categoria]) {
            categorias[categoria] = [];
          }
          categorias[categoria].push(n);
        });
      });

      const relacionadas = Object.values(categorias)
        .flat()
        .filter(n => n.id !== id && n.categoria === noticia.categoria)
        .slice(0, 6); // Máximo 6 noticias relacionadas

      let slideIndex = 0;
      for (let i = 0; i < relacionadas.length; i += 3) {
        const grupo = relacionadas.slice(i, i + 3);
        const isActive = slideIndex === 0 ? "active" : "";

        const items = grupo.map(rel => `
          <div class="col-md-4">
            <a href="noticia.html?id=${rel.id}" class="text-decoration-none text-white">
              <div class="card bg-dark border border-light-subtle h-100">
                <img src="${rel.imagen}" class="card-img-top object-fit-cover" alt="${rel.titulo}" style="height: 180px;">
                <div class="card-body">
                  <h5 class="card-title fw-bold">${rel.titulo}</h5>
                  <p class="card-text">${rel.texto.substring(0, 80)}...</p>
                </div>
              </div>
            </a>
          </div>
        `).join("");

        carrusel.append(`
          <div class="carousel-item ${isActive}">
            <div class="row g-4">
              ${items}
            </div>
          </div>
        `);

        slideIndex++;
      }
    },
    error: function (err) {
      console.error("Error al cargar el JSON:", err);
    }
  });
});


