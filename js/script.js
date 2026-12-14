$(document).ready(function () {
  // Muestra la fecha actual del dispositivo.
  const fecha = new Date();
  $("#today").text(fecha.toLocaleDateString("es-MX", {
    weekday: "short", day: "2-digit", month: "short", year: "numeric"
  }));

  // EFECTO jQuery: las tarjetas aparecen suavemente al cargar.
  $(".metric-card").hide().each(function (i) {
    $(this).delay(i * 100).fadeIn(450);
  });

  // EVENTO CLICK: cambia entre las secciones del panel.
  $(".nav-btn").on("click", function () {
    const vista = $(this).data("view");
    $(".nav-btn").removeClass("active");
    $(this).addClass("active");
    $(".view-panel:visible").stop(true, true).fadeOut(150, function () {
      $(".view-panel").addClass("hidden");
      $("#view-" + vista).removeClass("hidden").hide().fadeIn(300);
    });
  });

  // Los botones internos también permiten abrir una sección.
  $("[data-go]").on("click", function () {
    const vista = $(this).data("go");
    $('.nav-btn[data-view="' + vista + '"]').trigger("click");
  });

  // EVENTO MOUSE HOVER: resalta las tarjetas y barras al pasar el cursor.
  $(".metric-card").hover(
    function () { $(this).css("border-color", "#77ad91"); },
    function () { $(this).css("border-color", "#e5ece7"); }
  );
  $(".bar-wrap").hover(
    function () { $(this).closest(".chart-row").css("background", "#f5faf6"); },
    function () { $(this).closest(".chart-row").css("background", "transparent"); }
  );

  // EVENTO CLICK: muestra información de la barra seleccionada.
  $(".bar-wrap").on("click", function () {
    const mes = $(this).data("month");
    const valor = $(this).data("value");
    $("#chartDetail").hide().text("En " + mes + " las ventas simuladas fueron de " + valor + " pesos.").fadeIn(250);
  });

  // EVENTO CLICK: muestra el detalle de cada tarjeta.
  $(".metric-card").on("click keydown", function (event) {
    if (event.type === "click" || event.key === "Enter" || event.key === " ") {
      if (event.type === "keydown") event.preventDefault();
      mostrarAviso($(this).data("detail"));
    }
  });

  // EVENTO KEYUP: filtra filas y tarjetas mientras se escribe.
  $("#searchInput").on("keyup", function () {
    const palabra = $(this).val().toLowerCase().trim();
    let visibles = 0;
    $("tbody tr").each(function () {
      const coincide = $(this).text().toLowerCase().includes(palabra);
      $(this).toggle(coincide);
      if (coincide) visibles++;
    });
    $(".product-highlight").each(function () {
      $(this).toggle($(this).text().toLowerCase().includes(palabra) || palabra === "");
    });
    $("#keyboardMessage").text(palabra ? "Coincidencias encontradas en las tablas: " + visibles : "");
  });

  // EVENTO KEYDOWN: Enter muestra un mensaje y Escape limpia el buscador.
  $("#searchInput").on("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      $("#keyboardMessage").text("Búsqueda realizada. Revisa los registros visibles.");
    }
    if (event.key === "Escape") {
      $(this).val("").trigger("keyup");
      $("#keyboardMessage").text("Búsqueda limpiada con la tecla Escape.");
    }
  });

  // EFECTO jQuery slideToggle: abre o cierra la explicación.
  $("#noticeToggle").on("click", function () {
    $("#noticeContent").slideToggle(250);
    const abierto = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!abierto));
  });

  // Simula una actualización y vuelve a mostrar las tarjetas con fadeIn.
  $("#refreshBtn").on("click", function () {
    const boton = $(this);
    boton.prop("disabled", true).text("Actualizando...");
    $(".metric-card").fadeOut(180, function () {
      $(".metric-card").fadeIn(350);
    });
    setTimeout(function () {
      boton.prop("disabled", false).text("↻ Actualizar datos");
      mostrarAviso("Los datos de demostración se actualizaron visualmente.");
    }, 650);
  });

  function mostrarAviso(mensaje) {
    $("#toast").stop(true, true).text(mensaje).fadeIn(200).delay(2600).fadeOut(400);
  }
});
