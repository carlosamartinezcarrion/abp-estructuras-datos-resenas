// Ejecutar: node --env-file=.env.local scripts/obtenerPortadas.js
// Rellena el campo "poster" de las películas que todavía no lo tienen.
const fs = require("node:fs");
const path = require("node:path");

const ruta = path.join(__dirname, "..", "data", "peliculas.json");
const peliculas = JSON.parse(fs.readFileSync(ruta, "utf8"));

async function buscarPoster(titulo, anio) {
  const url = new URL("https://api.themoviedb.org/3/search/movie");
  url.searchParams.set("query", titulo);
  if (anio) url.searchParams.set("year", anio);

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${process.env.TMDB_TOKEN}` },
  });
  if (!res.ok) throw new Error(`TMDb respondió ${res.status}`);

  const { results } = await res.json();
  return results?.[0]?.poster_path ?? null;
}

(async () => {
  let actualizadas = 0;

  for (const p of peliculas) {
    if (p.poster) continue; // ya tiene póster, se salta

    try {
      const poster = await buscarPoster(p.titulo, p.anio);
      if (poster) {
        p.poster = poster;
        actualizadas++;
        console.log("✔", p.titulo);
      } else {
        console.log("✘ sin póster:", p.titulo);
      }
    } catch (e) {
      console.log("Error con", p.titulo, "-", e.message);
    }
  }

  fs.writeFileSync(ruta, JSON.stringify(peliculas, null, 2));
  console.log(`Listo: ${actualizadas} pósters nuevos`);
})();