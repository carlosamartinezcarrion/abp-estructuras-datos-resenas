// Ejecutar: node --env-file=.env.local scripts/importarPeliculas.js
const fs = require("node:fs");
const path = require("node:path");

const PAGINAS = 10; // 10 páginas x 20 = hasta 200 películas
const LISTA = "top_rated"; // también: "popular", "now_playing"

const ruta = path.join(__dirname, "..", "data", "peliculas.json");
const existentes = JSON.parse(fs.readFileSync(ruta, "utf8"));

const headers = { Authorization: `Bearer ${process.env.TMDB_TOKEN}` };

async function pedir(endpoint, params = {}) {
  const url = new URL(`https://api.themoviedb.org/3${endpoint}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`TMDb respondió ${res.status} en ${endpoint}`);
  return res.json();
}

const clave = (titulo, anio) => `${titulo.trim().toLowerCase()}|${anio}`;

(async () => {
  // 1. Géneros: { 18: "Drama", 80: "Crimen", ... }
  const { genres } = await pedir("/genre/movie/list", { language: "es-MX" });
  const nombreGenero = Object.fromEntries(genres.map((g) => [g.id, g.name]));

  // 2. Para no duplicar lo que ya tienes
  const vistas = new Set(existentes.map((p) => clave(p.titulo, p.anio)));
  let siguienteId = Math.max(0, ...existentes.map((p) => Number(p.id))) + 1;

  // 3. Descargar las páginas
  let nuevas = 0;
  for (let pagina = 1; pagina <= PAGINAS; pagina++) {
    const { results } = await pedir(`/movie/${LISTA}`, {
      language: "en-US",
      page: pagina,
    });

    for (const m of results) {
      const anio = Number((m.release_date || "").slice(0, 4)) || null;
      if (!m.title || vistas.has(clave(m.title, anio))) continue;

      existentes.push({
        id: siguienteId++,
        titulo: m.title,
        anio,
        generos: m.genre_ids.map((id) => nombreGenero[id]).filter(Boolean),
        poster: m.poster_path ?? null,
      });
      vistas.add(clave(m.title, anio));
      nuevas++;
    }
    console.log(`Página ${pagina}/${PAGINAS} lista`);
  }

  fs.writeFileSync(ruta, JSON.stringify(existentes, null, 2));
  console.log(`Listo: ${nuevas} películas nuevas. Total: ${existentes.length}`);
})().catch((e) => console.error("Error:", e.message));