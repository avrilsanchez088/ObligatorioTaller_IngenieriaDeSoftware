import { autenticar } from "./auth.js";

if (sessionStorage.getItem("adminLogueado") === "true") {
  window.location.href = "../index.html";
}

const form = document.getElementById("loginForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const password = document.getElementById("password").value.trim();

  if (autenticar(usuario, password)) {
    sessionStorage.setItem("adminLogueado", "true");
    window.location.href = "../index.html";
  } else {
    alert("❌ Usuario o contraseña incorrectos");
  }
});
