import { autenticar } from "../js/auth.js";

test("devuelve true si usuario y contraseña son correctos", () => {
  const resultado = autenticar("admin", "1234");
  expect(resultado).toBe(true);
});

test("devuelve false si el usuario es incorrecto", () => {
  const resultado = autenticar("otro", "1234");
  expect(resultado).toBe(false);
});

test("devuelve false si la contraseña es incorrecta", () => {
  const resultado = autenticar("admin", "0000");
  expect(resultado).toBe(false);
});

test("devuelve false si el usuario está vacío", () => {
  const resultado = autenticar("", "1234");
  expect(resultado).toBe(false);
});

test("devuelve false si la contraseña está vacía", () => {
  const resultado = autenticar("admin", "");
  expect(resultado).toBe(false);
});
