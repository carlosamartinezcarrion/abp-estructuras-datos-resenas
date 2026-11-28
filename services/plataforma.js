// lib/plataforma.js
import path from "node:path";
import { PlataformaValoraciones as Plataforma } from "../src/plataformaValoraciones.js";

function crearPlataforma() {
  const rutaPeliculas = path.join(process.cwd(), "data", "peliculas.json");
  const rutaResenas = path.join(process.cwd(), "data", "resenas.jsonl");

  const plataforma = new Plataforma({ archivoResenas: rutaResenas });
  plataforma.cargarPeliculas(rutaPeliculas);

  const r = plataforma.cargarResenas(rutaResenas);
  console.log("Reseñas cargadas:", r);

  return plataforma;
}

// Se guarda en globalThis para que el modo desarrollo (que recarga módulos)
// no cree una plataforma nueva en cada cambio y pierda las reseñas en memoria.
export function obtenerPlataforma() {
  if (!globalThis.__plataforma) {
    globalThis.__plataforma = crearPlataforma();
  }
  return globalThis.__plataforma;
}