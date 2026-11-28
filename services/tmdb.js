/** Autor: Emily Salas. Integración externa: catálogo y valoraciones TMDB. */
const BASE = 'https://api.themoviedb.org/3';

export async function obtenerPeliculas(consulta = '', pagina = 1) {
  const token = process.env.TMDB_ACCESS_TOKEN || process.env.TMDB_TOKEN;
  if (!token) throw new Error('Falta configurar el token de TMDB');
  const url = new URL(BASE + (consulta ? '/search/movie' : '/movie/popular'));
  url.search = new URLSearchParams({ language: 'es-ES', page: String(pagina), include_adult: 'false' });
  if (consulta) url.searchParams.set('query', consulta);
  // El token permanece en el servidor; no se envía al navegador.
  const respuesta = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    signal: AbortSignal.timeout(10000), next: { revalidate: 300 }
  });
  if (!respuesta.ok) throw new Error(`TMDB respondió ${respuesta.status}`);
  const datos = await respuesta.json();
  // Actividad 1: valoración externa, separada de las reseñas locales.
  return { fuente: 'TMDB', pagina, totalPaginas: Math.min(datos.total_pages, 500), peliculas: datos.results.map(p => {
    const cantidad = p.vote_count;
    const promedio = cantidad > 0 ? p.vote_average / 2 : null;
    return { id: String(p.id), titulo: p.title, anio: Number(p.release_date?.slice(0, 4)) || null,
      poster: p.poster_path, promedioTMDB: promedio, cantidadTMDB: cantidad,
      categoria: promedio === null ? 'Sin calificaciones' : promedio >= 4 ? 'Destacada' : promedio >= 3 ? 'Regular' : 'Baja' };
  }) };
}

// Autor: Emily Salas. Ficha, reparto y reseñas externas bajo demanda.
async function pedirDetalle(endpoint, params = {}) {
  const token = process.env.TMDB_ACCESS_TOKEN || process.env.TMDB_TOKEN;
  if (!token) throw new Error('Falta configurar el token de TMDB');
  const url = new URL(BASE + endpoint);
  url.search = new URLSearchParams(params);
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(10000), next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`TMDB respondió ${res.status}`);
  return res.json();
}
export async function obtenerFicha(id, pagina = 1) {
  if (!/^\d+$/.test(String(id))) throw new Error('ID inválido');
  const ficha = await pedirDetalle(`/movie/${id}`, {language:'es-ES', append_to_response:'credits'});
  let resenas = null;
  try { resenas = await pedirDetalle(`/movie/${id}/reviews`, {language:'en-US', page:String(pagina)}); } catch { /* La ficha sigue disponible. */ }
  return { ...ficha, resenas };
}
// Los IDs locales son consecutivos: nunca se equiparan a los IDs externos.
export async function resolverIdTMDB(pelicula) {
  const datos = await pedirDetalle('/search/movie', {query:pelicula.titulo, language:'en-US', ...(pelicula.anio ? {year:String(pelicula.anio)} : {})});
  const normal = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const candidatos = (datos.results || []).filter(m => pelicula.poster && m.poster_path === pelicula.poster);
  if (candidatos.length === 1) return candidatos[0].id;
  const exactos = (datos.results || []).filter(m => pelicula.anio && Number(m.release_date?.slice(0,4)) === pelicula.anio && [m.title,m.original_title].some(t => normal(t) === normal(pelicula.titulo)));
  return exactos.length === 1 ? exactos[0].id : null;
}
