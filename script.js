const input = document.querySelector("#nombreInput");
const saludo = document.querySelector("#saludoTexto");
const elfo = document.querySelector("#Elfo");
const guerrero = document.querySelector("#Guerrero");
const mago = document.querySelector("#Mago");
const btnModo = document.querySelector("#toggleModo");
const body = document.querySelector("body");
const barra = document.querySelector("#barraProgreso");
const sumar = document.querySelector("#btnAumentar");
const restar = document.querySelector("#btnDisminuir");
const btnSecreto = document.querySelector("#btnSecreto");

let progreso = 0;
let claseElegida = "";

function guardarDatos() {
  localStorage.setItem("nombre", input.value);
  localStorage.setItem("clase", claseElegida);
  localStorage.setItem("progreso", progreso);
  localStorage.setItem("modoOscuro", body.classList.contains("dark-mode"));
}

function cargarDatos() {
  const nombreGuardado = localStorage.getItem("nombre");
  const claseGuardada = localStorage.getItem("clase");
  const progresoGuardado = localStorage.getItem("progreso");
  const modoOscuroGuardado = localStorage.getItem("modoOscuro");

  if (nombreGuardado) input.value = nombreGuardado;
  if (claseGuardada) claseElegida = claseGuardada;
  if (progresoGuardado) progreso = parseInt(progresoGuardado);

  if (modoOscuroGuardado === "true") {
    body.classList.add("dark-mode");
    btnModo.innerText = "Ver Reino Diurno";
  } else {
    body.classList.remove("dark-mode");
    btnModo.innerText = "Ver Reino Nocturno";
  }

  barra.style.width = progreso + "%";
  barra.innerText = progreso + "%";

  actualizarSaludo();
  actualizarEstado();
}

function actualizarSaludo() {
  if (claseElegida === "") {
    saludo.innerText = "Bienvenido, " + input.value;
  } else {
    saludo.innerText =
      "Bienvenido, " + input.value + " serás un " + claseElegida;
  }
}

function actualizarEstado() {
  barra.classList.remove("progreso-bajo", "progreso-medio", "progreso-alto");

  if (progreso < 40) {
    barra.classList.add("progreso-bajo");
  } else if (progreso < 70) {
    barra.classList.add("progreso-medio");
  } else {
    barra.classList.add("progreso-alto");
  }

  if (progreso >= 100) {
    btnSecreto.disabled = false;
    btnSecreto.classList.remove("disabled-btn");
    btnSecreto.classList.add("enabled-btn");
    btnSecreto.innerText = "🔓 Reclamar recompensa";
  } else {
    btnSecreto.disabled = true;
    btnSecreto.classList.remove("enabled-btn");
    btnSecreto.classList.add("disabled-btn");
    btnSecreto.innerText = "🔒 Botón Bloqueado";
  }

  guardarDatos();
}

sumar.addEventListener("click", function () {
  if (progreso < 100) {
    progreso += 10;
    if (progreso > 100) progreso = 100;
  }

  barra.style.width = progreso + "%";
  barra.innerText = progreso + "%";

  actualizarEstado();
});

restar.addEventListener("click", function () {
  if (progreso > 0) {
    progreso -= 10;
    if (progreso < 0) progreso = 0;
  }

  barra.style.width = progreso + "%";
  barra.innerText = progreso + "%";

  actualizarEstado();
});

btnModo.addEventListener("click", function () {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    btnModo.innerText = "Ver Reino Diurno";
  } else {
    btnModo.innerText = "Ver Reino Nocturno";
  }

  guardarDatos();
});

input.addEventListener("input", function () {
  actualizarSaludo();
  guardarDatos();
});

guerrero.addEventListener("click", function () {
  claseElegida = "Guerrero";
  actualizarSaludo();
  guardarDatos();
});

mago.addEventListener("click", function () {
  claseElegida = "Mago";
  actualizarSaludo();
  guardarDatos();
});

elfo.addEventListener("click", function () {
  claseElegida = "Elfo";
  actualizarSaludo();
  guardarDatos();
});

btnSecreto.addEventListener("click", function () {
  if (progreso >= 100) {
    window.location.href = "https://youtu.be/dQw4w9WgXcQ?si=y627CyR4t7_BNRr3";
  }
});

cargarDatos();
