'use strict';
const { Plataforma } = require('./plataforma');

/** Autor: Emily Salas. Actividad 1: valoración histórica de películas. */
function categorizar(promedio, cantidad) {
  if (cantidad === 0) return 'sin calificaciones';
  if (promedio >= 4) return 'destacada';
  if (promedio >= 3) return 'regular';
  return 'baja';
}

class PlataformaValoraciones extends Plataforma {
  // Actividad 2 — Emily Salas: índice del catálogo por identificador.
  constructor(opciones) {
    super(opciones);
    this.indice = new Map();
  }

  // Sustituye la búsqueda secuencial únicamente en esta extensión.
  _pelicula(id) {
    return this.indice.get(String(id));
  }

  agregarPelicula(raw) {
    if (!super.agregarPelicula(raw)) return false;
    const pelicula = this.peliculas[this.peliculas.length - 1];
    this.indice.set(pelicula.id, pelicula);
    return true;
  }

  // Actividad 1 — Emily Salas: categoría derivada de los contadores históricos.
  // No se recorre la cola ni se mantienen contadores duplicados.
  _detalle(pelicula) {
    return {
      ...super._detalle(pelicula),
      categoria: categorizar(pelicula.promedio, pelicula.cantidad),
    };
  }

  // Actividad 2 — Emily Salas: carga conjunta y consulta mediante el índice.
  // Usar sobre una instancia nueva para no contabilizar reseñas dos veces.
  cargarCatalogo(rutaPeliculas, rutaResenas) {
    if (this.peliculas.length !== 0) return { error: 'El catálogo ya contiene películas.' };
    try {
      const peliculas = this.cargarPeliculas(rutaPeliculas);
      if (peliculas.error) return { peliculas, error: peliculas.error };
      const archivo = this.archivoResenas;
      try {
        const resenas = this.cargarResenas(rutaResenas);
        return { peliculas, resenas, ...(resenas.error ? { error: resenas.error } : {}) };
      } finally {
        this.archivoResenas = archivo;
      }
    } catch (error) {
      return { error: error.message };
    }
  }
}
module.exports = { PlataformaValoraciones, categorizar };
