/** Autor: Emily Salas. Ruta independiente de consulta externa. */
import { NextResponse } from 'next/server';
import { obtenerPeliculas } from '../../../services/tmdb.js';
export async function GET(request) {
  const params = request.nextUrl.searchParams;
  const pagina = Number(params.get('page') || 1);
  if (!Number.isInteger(pagina) || pagina < 1 || pagina > 500)
    return NextResponse.json({ error: 'Página inválida' }, { status: 400 });
  try {
    return NextResponse.json(await obtenerPeliculas(params.get('q')?.trim() || '', pagina));
  } catch (error) {
    console.error('[TMDB]', error.message);
    return NextResponse.json({ error: 'No se pudo consultar TMDB' }, { status: 503 });
  }
}
