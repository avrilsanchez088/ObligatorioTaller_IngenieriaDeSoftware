const HORA_APERTURA = "09:00";
const HORA_CIERRE = "18:00";

// ==========================
// Servicios
// ==========================

const servicios = [
  { id: "castracion", nombre: "Castración", duracion: 120 },
  { id: "baño", nombre: "Baño", duracion: 60 },
  { id: "vacunacion", nombre: "Vacunación", duracion: 15 },
  { id: "desparacitacion", nombre: "Desparasitación", duracion: 15 },
  { id: "consulta", nombre: "Consulta general", duracion: 15 }
];

// ==========================
// Profesionales
// ==========================

const profesionales = [
  {
    nombre: "Dra. Sofía Pereira",
    rol: "veterinaria",
    especialidades: ["consulta", "vacunacion", "desparacitacion"],
    bio: "Me enfoco en prevenir problemas antes de que aparezcan y en explicar todo de forma clara."
  },
  {
    nombre: "Dr. Martín Rodríguez",
    rol: "veterinario",
    especialidades: ["castracion"],
    bio: "Trabajo con procedimientos seguros y un seguimiento postoperatorio cercano."
  },
  {
    nombre: "Valentina López",
    rol: "estetica",
    especialidades: ["baño"],
    bio: "Prioridad: que la experiencia sea tranquila y sin estrés."
  }
];

// ==========================
// DOM (solo si existe)
// ==========================


// ==========================
// Validaciones
// ==========================

export function validarDatosReserva(reserva) {
  if (
    !reserva.nombre ||
    !reserva.email ||
    !reserva.telefono ||
    !reserva.mascota ||
    !reserva.servicio ||
    !reserva.profesional ||
    !reserva.fecha ||
    !reserva.horaInicio
  ) {
    return "Todos los campos son obligatorios.";
  }

  if (!reserva.email.includes("@")) {
    return "El email debe contener '@'.";
  }

  if (!/^\d{9}$/.test(reserva.telefono)) {
    return "El teléfono debe tener 9 dígitos.";
  }

  if (
    reserva.horaInicio < HORA_APERTURA ||
    reserva.horaInicio >= HORA_CIERRE
  ) {
    return "El horario debe estar entre 09:00 y 18:00.";
  }

  const horaFin = calcularHoraFin(reserva.horaInicio, reserva.servicio);

  if (horaFin > HORA_CIERRE) {
    return "El turno no puede finalizar después de las 18:00.";
  }

  return null;
}

// ==========================
// Cálculo horario
// ==========================

export function calcularHoraFin(horaInicio, servicioId) {
  const servicio = servicios.find(s => s.id === servicioId);

  if (!servicio) {
    throw new Error("Servicio no válido");
  }

  const [h, m] = horaInicio.split(":").map(Number);
  const fecha = new Date();
  fecha.setHours(h);
  fecha.setMinutes(m + servicio.duracion);

  return fecha.toTimeString().slice(0, 5);
}

// ==========================
// Superposición
// ==========================

export function haySuperposicion(inicio1, fin1, inicio2, fin2) {
  return inicio1 < fin2 && fin1 > inicio2;
}

export function profesionalDisponible(reservas, nuevaReserva) {
  const horaFinNueva = calcularHoraFin(
    nuevaReserva.horaInicio,
    nuevaReserva.servicio
  );

  return !reservas.some(r =>
    r.profesional === nuevaReserva.profesional &&
    r.fecha === nuevaReserva.fecha &&
    haySuperposicion(
      nuevaReserva.horaInicio,
      horaFinNueva,
      r.horaInicio,
      r.horaFin
    )
  );
}

