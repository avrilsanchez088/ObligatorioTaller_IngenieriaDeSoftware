const ADMIN_USER = "admin";
const ADMIN_PASS = "1234";

export function autenticar(usuario, password) {
  return usuario === ADMIN_USER && password === ADMIN_PASS;
}
