document.addEventListener("DOMContentLoaded", () => {

  const tablaBody = document.getElementById("tablaReservas");

  if (!tablaBody) return;

  if (sessionStorage.getItem("adminLogueado") !== "true") {
    window.location.href = "../index.html";
    return;
  }

  function obtenerReservas() {
    return JSON.parse(localStorage.getItem("reservas")) || [];
  }

  function guardarReservas(reservas) {
    localStorage.setItem("reservas", JSON.stringify(reservas));
  }

  function renderReservas() {
    const reservas = obtenerReservas();
    tablaBody.innerHTML = "";

    if (reservas.length === 0) {
      tablaBody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center">No hay reservas</td>
        </tr>
      `;
      return;
    }

    reservas.forEach((r, index) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${r.fecha}</td>
        <td>${r.horaInicio} - ${r.horaFin}</td>
        <td>${r.servicio}</td>
        <td>${r.profesional}</td>
        <td>${r.nombre}</td>
        <td>${r.mascota}</td>
        <td>
          <button class="btn btn-sm btn-danger btn-cancelar" data-index="${index}">
            Cancelar
          </button>
        </td>
      `;

      tablaBody.appendChild(tr);
    });
  }

  // ==========================
  // Cancelar reserva
  // ==========================

  tablaBody.addEventListener("click", (e) => {
    if (!e.target.classList.contains("btn-cancelar")) return;

    const index = e.target.dataset.index;

    if (!confirm("¿Seguro que querés cancelar esta reserva?")) return;

    const reservas = obtenerReservas();
    reservas.splice(index, 1);
    guardarReservas(reservas);

    renderReservas();
  });

  renderReservas();

});
