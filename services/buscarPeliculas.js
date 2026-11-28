import { obtenerPlataforma } from "./plataforma.js";

// Devuelve las películas que coinciden, en el orden de relevancia de buscar().
// Sin texto, devuelve todo el catálogo.
export function buscarPeliculas(texto, limite = 50) {
  const plataforma = obtenerPlataforma();
  const q = String(texto ?? "").trim();
  if (q === "") return plataforma.peliculas;

  const resultados = plataforma.buscar(q, limite) ?? [];
  const porId = new Map(plataforma.peliculas.map((p) => [p.id, p]));

  return resultados
    .map((r) => porId.get(String((r.pelicula ?? r).id)))
    .filter(Boolean);
}