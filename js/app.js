import {
    validarDatosReserva,
    calcularHoraFin,
    profesionalDisponible
} from "./reservas.js";

document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // NAVBAR / LOGIN
    // ==========================

    const adminLink = document.getElementById("adminLink");
    const logoutLink = document.getElementById("logoutLink");
    const loginLink = document.getElementById("loginLink");
    const logoutBtn = document.getElementById("logoutBtn");

    const estaLogueado = sessionStorage.getItem("adminLogueado") === "true";

    if (estaLogueado) {
        adminLink?.classList.remove("d-none");
        logoutLink?.classList.remove("d-none");
        loginLink?.classList.add("d-none");
    } else {
        adminLink?.classList.add("d-none");
        logoutLink?.classList.add("d-none");
        loginLink?.classList.remove("d-none");
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            sessionStorage.removeItem("adminLogueado");
            window.location.href = "/index.html";
        });
    }

    // ==========================
    // FORMULARIO DE RESERVAS
    // ==========================

    const form = document.querySelector("form");
    if (!form) return; // si no estamos en la página de reservas

    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const telefono = document.getElementById("telefono");
    const mascota = document.getElementById("mascota");
    const servicio = document.getElementById("servicio");
    const profesional = document.getElementById("profesional");
    const fecha = document.getElementById("fecha");
    const hora = document.getElementById("hora");
    const selectServicio = document.getElementById("servicio");
    const selectProfesional = document.getElementById("profesional");

    if (selectServicio && selectProfesional) {
        cargarServicios();

        selectServicio.addEventListener("change", () => {
            cargarProfesionales(selectServicio.value);
        });
    }

    // ==========================
    // Cargar servicios
    // ==========================

    function cargarServicios() {
        selectServicio.innerHTML =
            `<option value="" selected disabled>Seleccionar servicio</option>`;

        servicios.forEach(servicio => {
            const option = document.createElement("option");
            option.value = servicio.id;
            option.textContent = `${servicio.nombre} (${servicio.duracion} min)`;
            selectServicio.appendChild(option);
        });
    }

    // ==========================
    // Cargar profesionales
    // ==========================

    function cargarProfesionales(servicioSeleccionado) {
        selectProfesional.innerHTML =
            `<option value="" selected disabled>Seleccionar profesional</option>`;

        const disponibles = profesionales.filter(p =>
            p.especialidades.includes(servicioSeleccionado)
        );

        disponibles.forEach(p => {
            const option = document.createElement("option");
            option.value = p.nombre;
            option.textContent = p.nombre;
            option.title = p.bio;
            selectProfesional.appendChild(option);
        });

        selectProfesional.disabled = disponibles.length === 0;
    }


    // ==========================
    // LocalStorage helpers
    // ==========================
    function mostrarAlerta(titulo, mensaje, tipo = "success") {
        const colores = {
            success: "success",
            error: "danger",
            warning: "warning"
        };

        const alerta = document.createElement("div");
        alerta.className = `alert alert-${colores[tipo]} alert-dismissible fade show mt-4`;
        alerta.innerHTML = `
    <strong>${titulo}</strong>
    <div class="mt-2">${mensaje}</div>
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `;

        document.querySelector("main").prepend(alerta);

        setTimeout(() => alerta.remove(), 6000);
    }

    function obtenerReservas() {
        return JSON.parse(localStorage.getItem("reservas")) || [];
    }

    function guardarReservas(reservas) {
        localStorage.setItem("reservas", JSON.stringify(reservas));
    }

    // ==========================
    // SUBMIT RESERVA
    // ==========================

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const reserva = {
            nombre: nombre.value.trim(),
            email: email.value.trim(),
            telefono: telefono.value.trim(),
            mascota: mascota.value.trim(),
            servicio: servicio.value,
            profesional: profesional.value,
            fecha: fecha.value,
            horaInicio: hora.value
        };

        const error = validarDatosReserva(reserva);
        if (error) {
            mostrarAlerta("Error", error, "error");
            return;
        }

        const reservas = obtenerReservas();

        if (!profesionalDisponible(reservas, reserva)) {
            mostrarAlerta(
                "Profesional ocupado",
                `El profesional <strong>${reserva.profesional}</strong> no está disponible en ese horario.`,
                "error"
            );
            return;
        }

        const nuevaReserva = {
            ...reserva,
            horaFin: calcularHoraFin(reserva.horaInicio, reserva.servicio)
        };

        reservas.push(nuevaReserva);
        guardarReservas(reservas);

        mostrarAlerta(
            "Reserva confirmada ✅",
            `
        <p><strong>Cliente:</strong> ${nuevaReserva.nombre}</p>
        <p><strong>Mascota:</strong> ${nuevaReserva.mascota}</p>
        <p><strong>Profesional:</strong> ${nuevaReserva.profesional}</p>
        <p><strong>Fecha:</strong> ${nuevaReserva.fecha}</p>
        <p><strong>Horario:</strong> ${nuevaReserva.horaInicio} - ${nuevaReserva.horaFin}</p>
      `,
            "success"
        );

        form.reset();
    });




});
