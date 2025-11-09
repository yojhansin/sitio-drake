

  $(document).ready(function () {
    // Obtener el ID de la URL
    const params = new URLSearchParams(window.location.search);
    let id = params.get("id");

    // Si no hay ID, asignamos uno por defecto
    if (!id) {
      id = "meekmill";
      history.replaceState(null, "", "?id=" + id);
    }

    // Cargar el archivo JSON
    $.getJSON("assets/json/polemicas.json", function (data) {
      // Buscar la polémica por ID
      const polemica = data.find(p => p.id === id);

      // Si no se encuentra, mostrar mensaje de error
      if (!polemica) {
        $("#contenido-polemica").html("<p class='text-danger'>Polémica no encontrada.</p>");
        return;
      }

      // Cargar imagen y título
      $("#titulo-polemica").text(polemica.titulo);
      $("#imagen-polemica").attr("src", polemica.imagen).attr("alt", polemica.titulo);

      // Cargar párrafos del contenido
      const parrafos = polemica.contenido.map(p => `<p class="mb-3">${p}</p>`).join("");
      $("#texto-polemica").html(parrafos);

      // Cargar datos adicionales como lista
      const datosHTML = Object.entries(polemica.datos)
        .map(([clave, valor]) => `<li><strong>${clave}:</strong> ${valor}</li>`)
        .join("");
      $("#datos-polemica").html(datosHTML);

      // Cargar otras polémicas
      const otras = data.filter(p => p.id !== id);

      if (otras.length > 0) {
        let otrasHTML = "";
        otras.forEach(p => {
          otrasHTML += `
            <div class="col-md-6 col-lg-4 mb-4">
              <a href="detalle-polemicas.html?id=${p.id}" class="text-decoration-none text-white">
                <div class="card bg-secondary-subtle text-dark h-100 border-0 rounded-4 shadow-sm">
                  <img src="${p.imagen}" class="card-img-top rounded-top-4" alt="${p.titulo}">
                  <div class="card-body">
                    <h5 class="card-title fw-bold">${p.titulo}</h5>
                    <p class="card-text">${p.contenido[0]}</p>
                  </div>
                </div>
              </a>
            </div>
          `;
        });

        $("#otras-polemicas").html(`
          <h2 class="text-center fw-bold display-6 mb-4">Otras polémicas</h2>
          <div class="row g-4">${otrasHTML}</div>
        `);
      }
    });

    // Permitir navegación normal a otras páginas de detalles
    $(document).on('click', 'a[href^="detalle-polemicas.html"]', function (e) {
      e.stopImmediatePropagation();
      window.location.href = $(this).attr('href');
    });
  });
