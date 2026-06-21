// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
{ text: "Alla el océano", time: 1 },
{ text: "Navegando lejos", time: 5 },
{ text: "No puedo esperar", time: 8 },
{ text: "A verte crecer conmigo", time: 13 },
{ text: "Pero supongo que ambos debemos ser pacientes", time: 17 },
{ text: "Porque es un largo camino por recorrer", time: 24 },
{ text: "Un arduo sendero por andar", time: 29 },
{ text: "Si, es un largo camino por recorrer", time: 30 },
{ text: "Pero mientras tanto", time: 37 },
{ text: "Antes de cruzar la calle", time: 41 },
{ text: "Toma mi mano, papá", time: 46 },
{ text: "La vida es lo que te sucede", time: 51 },
{ text: "Mientras estas ocupado", time: 53 },
{ text: "Trabajando con arduo esfuerzo", time: 55 },
{ text: "Hermoso padre", time: 60 },
{ text: "Hermoso padre", time: 61 },
{ text: "Hermoso padre", time: 62 },
{ text: "Querido padre", time: 63 },
{ text: "Hermoso padre", time: 68 },
{ text: "Hermoso padre", time: 69 },
{ text: "Hermoso padre", time: 70 },
{ text: "Querido padre", time: 73 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);