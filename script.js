// =======================
// PREGUNTAS (RELLENA TÚ)
// =======================

// --- SENTENCIAS (V / F) ---
const preguntasSentencias = [

  {
    texto: "La técnica de PMV utilizada por el fundador de Buffer para validar usuarios fue una landing page.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Un inconveniente significativo del PMV tipo prototipo es que resulta muy caro.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Al buscar socios para un proyecto, se recomienda buscar primero a inversores.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "f"
  },
  {
    texto: "La relación entre socios en una empresa tiene tres fases principales.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "La meta principal en la fase secundaria de construcción de una empresa es validar hipótesis.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "f"
  },
  {
    texto: "Facemash permitía inicialmente votar qué persona era más atractiva a partir de dos fotos.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Una empresa debe usar su blog únicamente para hacer publicidad directa del producto.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "f"
  },
  {
    texto: "El retargeting consiste en impactar de nuevo a clientes potenciales que no finalizaron una compra.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Las acciones comerciales más valoradas por los clientes son las pruebas gratuitas.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "La venta consultiva ofrece una asesoría personalizada y adaptada a cada cliente.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "El ciclo de Deming es un ciclo de mejora continua.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Un producto nicho está orientado a mercados muy específicos y exigentes.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "El tamaño de una red comercial viene determinado por el número de productos vendidos.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "f"
  },
  {
    texto: "En una póliza de crédito se pagan intereses solo por el capital utilizado.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Los microcréditos suelen destinarse a colectivos con dificultades de acceso a financiación.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Las startups necesitan Venture Capital principalmente para hacer crecer y expandir su negocio.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Las empresas pueden conseguir financiación tanto interna como externa.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "La comunicación interna ascendente va de los empleados hacia los directivos.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "En una estructura funcional, los especialistas tienen una comunicación lenta e indirecta.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Big Data, minería de datos e inteligencia artificial tendrán alto impacto en el empleo futuro.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Un scout domina la autoevaluación y la recepción de feedback al comenzar su vida laboral.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "La fase más importante del coaching dentro del plan de carrera es la adaptación.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "En un convenio colectivo son relevantes las categorías, sueldos y jornada anual.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Para que la organización formal funcione, la autoridad debe estar claramente delimitada.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Un sentimiento es el resultado racional de una emoción procesada por el cerebro.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Los fines o misión de la empresa son el punto de partida de la planificación.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "La autoridad ideal para dirigir un equipo debe provenir del conocimiento y el carisma.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "La autoridad basada en el conocimiento se denomina autoridad por capacidad.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "Una ventaja del liderazgo laissez-faire es que empodera a las personas.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  },
  {
    texto: "El proverbio africano 'Si quieres ir rápido, ve solo; si quieres ir lejos, ve acompañado' destaca el liderazgo por ejemplo.",
    opciones: ["v) Verdadero", "f) Falso"],
    correcta: "v"
  }
];


// =======================
// FRASES DE ÁNIMO
// =======================
const frases_animo = [
  "¡Muy bien!",
  "¡Correcto!",
  "¡Buen trabajo!",
  "¡Así se hace!",
  "¡Perfecto!"
];

// =======================
// VARIABLES
// =======================
let preguntasParaEsteTest = [];
let i = 0;
let puntuacion = 0;

// =======================
// UTILIDADES
// =======================
function barajar(array) {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
}

function mostrarMensaje(texto, tipo) {
  const chat = document.getElementById("chat");
  const msg = document.createElement("div");
  msg.classList.add("message", tipo);
  msg.innerHTML = String(texto).replace(/\n/g, "<br>");
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

function limpiarChat() {
  const chat = document.getElementById("chat");
  if (chat) chat.innerHTML = "";
}

function getBotones() {
  const btnV = document.getElementById("btnV");
  const btnF = document.getElementById("btnF");

  if (!btnV || !btnF) {
    throw new Error("Faltan botones: revisa que existan #btnV y #btnF en el HTML.");
  }
  return { btnV, btnF };
}

function setBoton(btn, texto, onClick, mostrar = true) {
  btn.style.display = mostrar ? "inline-block" : "none";
  btn.disabled = false;
  btn.textContent = texto;
  btn.onclick = onClick;
}

// =======================
// MENÚ INICIAL
// =======================
function mostrarMenuInicial() {
  limpiarChat();

  mostrarMensaje(
    "👋 Hola, bienvenido a las preguntas del examen final del año pasado.\n\nPulsa START para comenzar. Todas las preguntas saldrán desordenadas.",
    "bot"
  );

  const { btnV, btnF } = getBotones();

  // btnV hace de START
  setBoton(btnV, "START", iniciarTest, true);

  // ocultamos el otro botón en el menú
  setBoton(btnF, "F", null, false);
}

// =======================
// INICIO DEL TEST (todas desordenadas)
// =======================
function iniciarTest() {
  if (typeof preguntasSentencias === "undefined" || !Array.isArray(preguntasSentencias)) {
    mostrarMensaje("❌ No existe el array 'preguntasSentencias' o no es un array.", "bot");
    return;
  }

  i = 0;
  puntuacion = 0;

  preguntasParaEsteTest = [...preguntasSentencias];
  barajar(preguntasParaEsteTest);

  const { btnV, btnF } = getBotones();

  // Botones V/F visibles y activos
  setBoton(btnV, "✔️ V", () => responder("v"), true);
  setBoton(btnF, "❌ F", () => responder("f"), true);

  mostrarPregunta();
}

// =======================
// MOSTRAR PREGUNTA
// =======================
function mostrarPregunta() {
  const p = preguntasParaEsteTest[i];
  if (!p) return;

  mostrarMensaje(`${p.texto}\n\n${p.opciones.join("\n")}`, "bot");
}

// =======================
// RESPONDER
// =======================
function responder(opcion) {
  const p = preguntasParaEsteTest[i];
  if (!p) return;

  mostrarMensaje(opcion.toUpperCase(), "user");

  if (opcion === p.correcta) {
    puntuacion++;
    mostrarMensaje(frases_animo[Math.floor(Math.random() * frases_animo.length)], "bot");
  } else {
    mostrarMensaje(`❌ Incorrecto. La correcta era ${p.correcta.toUpperCase()}`, "bot");
  }

  i++;

  if (i < preguntasParaEsteTest.length) {
    setTimeout(mostrarPregunta, 600);
  } else {
    setTimeout(() => {
      mostrarMensaje(`🏁 Resultado final: ${puntuacion} / ${preguntasParaEsteTest.length}`, "bot");
      setTimeout(mostrarMenuInicial, 1200);
    }, 600);
  }
}

// =======================
// ARRANQUE
// =======================
document.addEventListener("DOMContentLoaded", mostrarMenuInicial);


