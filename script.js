// ELEMENTOS

const texto = document.querySelector("#texto");

const btnLeer = document.querySelector("#btnLeer");
const btnDetener = document.querySelector("#btnDetener");
const btnLimpiar = document.querySelector("#btnLimpiar");

const velocidad = document.querySelector("#velocidad");
const valorVelocidad = document.querySelector("#valorVelocidad");

const tono = document.querySelector("#tono");
const valorTono = document.querySelector("#valorTono");

const estado = document.querySelector("#estado");

const textosRapidos = document.querySelectorAll(".textoRapido");

// ACTUALIZAR VELOCIDAD
velocidad.addEventListener("input", () => {
  valorVelocidad.textContent = velocidad.value;

});

// ACTUALIZAR TONO
tono.addEventListener("input", () => {
  valorTono.textContent = tono.value;

});

// LEER TEXO
btnLeer.addEventListener("click", () => {
  // OBTENER CONTENIDO
  const contenido = texto.value.trim();

  // VALIDACIÓN
  if(contenido === ""){
    estado.textContent =
      "Estado: escribí un texto primero.";
    return;

  }

  // CREAR MENSAJE
  const mensaje =
    new SpeechSynthesisUtterance(contenido);

  // CONFIGURACIONES
  mensaje.lang = "es-AR";
  mensaje.rate = Number(velocidad.value);
  mensaje.pitch = Number(tono.value);
  mensaje.volume = 1;

  // EVENTOS
  mensaje.onstart = () => {
    estado.textContent =
      "Estado: leyendo texto...";

  };

  mensaje.onend = () => {
    estado.textContent =
      "Estado: lectura finalizada.";

  };

  mensaje.onerror = () => {
    estado.textContent =
      "Estado: ocurrió un error.";

  };

  // HABLAR
  speechSynthesis.speak(mensaje);

});

// DETENER LECTURA
btnDetener.addEventListener("click", () => {
  speechSynthesis.cancel();
  estado.textContent =
    "Estado: lectura detenida.";

});

// LIMPIAR
btnLimpiar.addEventListener("click", () => {
  texto.value = "";
  estado.textContent =
    "Estado: contenido limpiado.";

});

// TEXTOS RÁPIDOS

textosRapidos.forEach((boton) => {
  boton.addEventListener("click", () => {
    texto.value = boton.textContent;

  });

});