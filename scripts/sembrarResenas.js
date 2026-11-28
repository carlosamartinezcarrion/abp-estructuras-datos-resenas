// Ejecutar: node scripts/sembrarResenas.js
// Para reemplazar un archivo existente: node scripts/sembrarResenas.js --reemplazar
const fs = require("node:fs");
const path = require("node:path");

const rutaPeliculas = path.join(__dirname, "..", "data", "peliculas.json");
const rutaResenas = path.join(__dirname, "..", "data", "resenas.jsonl");

// Evita pisar reseñas reales sin querer
if (fs.existsSync(rutaResenas) && fs.statSync(rutaResenas).size > 0
    && !process.argv.includes("--reemplazar")) {
  console.log("Ya existe data/resenas.jsonl con reseñas.");
  console.log("Usa --reemplazar si quieres sobrescribirlo (haz copia antes).");
  process.exit(0);
}

const peliculas = JSON.parse(fs.readFileSync(rutaPeliculas, "utf8"));

// Generador pseudoaleatorio con semilla: siempre produce los mismos datos
function crearAleatorio(semilla) {
  let a = semilla;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const azar = crearAleatorio(2026);
const elegir = (lista) => lista[Math.floor(azar() * lista.length)];

const USUARIOS = ["Ana", "Luis", "Carla", "Diego", "Valeria", "Mateo",
  "Sofía", "Andrés", "Camila", "Jorge", "Paula", "Daniel"];
const COMENTARIOS = {
  alta: ["Una obra maestra.", "Me encantó de principio a fin.",
    "Actuaciones increíbles.", "La volvería a ver sin dudarlo.", "Muy recomendada."],
  media: ["Buena, aunque le sobran minutos.", "Entretenida, sin más.",
    "Tiene buenos momentos.", "Cumple, pero esperaba más."],
  baja: ["No logró engancharme.", "Muy sobrevalorada.",
    "El final me decepcionó.", "Pudo ser mucho mejor."],
};

// Cantidad de reseñas según el "perfil" de cada película
function cantidadPara(i) {
  const grupo = i % 4;
  if (grupo === 0) return 0;                          // sin reseñas
  if (grupo === 1) return 1 + Math.floor(azar() * 5); // pocas (1-5)
  if (grupo === 2) return 8 + Math.floor(azar() * 10); // medias (8-17)
  return 25 + Math.floor(azar() * 20);                // muchas (25-44): desborda la cola de 20
}

const lineas = [];
const inicio = Date.now() - 180 * 24 * 3600 * 1000; // hace ~6 meses

peliculas.forEach((p, i) => {
  const n = cantidadPara(i);
  const base = 2 + azar() * 3; // gusto base de la película: 2 a 5
  for (let k = 0; k < n; k++) {
    // Calificación cercana a la base, en pasos de 0.5, entre 0.5 y 5
    let nota = Math.round((base + (azar() - 0.5) * 2) * 2) / 2;
    nota = Math.min(5, Math.max(0.5, nota));
    const tipo = nota >= 4 ? "alta" : nota >= 2.5 ? "media" : "baja";
    // Fechas crecientes: las últimas del archivo son las más recientes
    const fecha = new Date(inicio + ((k + 1) / (n + 1)) * 180 * 24 * 3600 * 1000);
    lineas.push(JSON.stringify({
      peliculaId: String(p.id),
      usuario: elegir(USUARIOS),
      calificacion: nota,
      comentario: elegir(COMENTARIOS[tipo]),
      fecha: fecha.toISOString(),
    }));
  }
});

fs.writeFileSync(rutaResenas, lineas.join("\n") + "\n");
console.log(`Listo: ${lineas.length} reseñas para ${peliculas.length} películas`);