import { validarDatosReserva } from "../js/reservas.js";

const reservaBase = {
  nombre: "Prueba",
  email: "prueba@mail.com",
  telefono: "123456789",
  mascota: "Firulais",
  servicio: "baño",
  profesional: "Dra. Sofía Pereira",
  fecha: "2026-02-12",
  horaInicio: "12:00"
};


test("debe devolver error si falta un campo obligatorio", () => {
  const reserva = { ...reservaBase, nombre: "" };

  const resultado = validarDatosReserva(reserva);

  expect(resultado).toBe("Todos los campos son obligatorios.");
});


test("debe devolver error si el email no contiene @", () => {
  const reserva = { ...reservaBase, email: "prueba" };

  const resultado = validarDatosReserva(reserva);

  expect(resultado).toBe("El email debe contener '@'.");
});


test("debe devolver error si el teléfono no tiene 9 dígitos", () => {
  const reserva = { ...reservaBase, telefono: "12345" };

  const resultado = validarDatosReserva(reserva);

  expect(resultado).toBe("El teléfono debe tener 9 dígitos.");
});


test("debe devolver error si la hora es antes de las 09:00", () => {
  const reserva = { ...reservaBase, horaInicio: "08:00" };

  const resultado = validarDatosReserva(reserva);

  expect(resultado).toBe("El horario debe estar entre 09:00 y 18:00.");
});


test("debe devolver error si el turno termina después de las 18:00", () => {
  const reserva = { ...reservaBase, horaInicio: "17:45" };
  // esto depende de cuánto dura "baño"

  const resultado = validarDatosReserva(reserva);

  expect(resultado).toBe("El turno no puede finalizar después de las 18:00.");
});


test("debe devolver null si todos los datos son válidos", () => {
  const reserva = { ...reservaBase };

  const resultado = validarDatosReserva(reserva);

  expect(resultado).toBeNull();
});
