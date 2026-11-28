'use server';
import { obtenerPlataforma } from '../../../../services/plataforma.js';
import { obtenerFicha } from '../../../../services/tmdb.js';
import { buscarLocal, historialLocal } from '../../../../services/resenasDetalle.js';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import fs from 'node:fs';
import path from 'node:path';

// Autor: Emily Salas. Registrar mediante la plataforma existente y conservar IDs locales.
export async function guardarResena(origen, id, form) {
  const usuario = String(form.get('usuario') || '').trim();
  const calificacion = Number(form.get('calificacion'));
  const comentario = String(form.get('comentario') || '').trim();
  const destino = `/pelicula/${origen}/${id}`;
  let estado = 'error';
  try {
    if (!['local','tmdb'].includes(origen) || !/^\d+$/.test(id) || !usuario || usuario.length > 100 || comentario.length > 5000 || !Number.isFinite(calificacion) || calificacion < .5 || calificacion > 5 || calificacion*2 % 1 !== 0) throw new Error('Datos inválidos');
    const plataforma = obtenerPlataforma();
    let local = plataforma.peliculas.find(p => origen === 'local' && p.id === id);
    if (origen === 'tmdb') {
      const ficha = await obtenerFicha(id);
      local = buscarLocal(ficha);
      if (!local) {
        // Incorporar una película externa nueva al catálogo persistente antes de reseñarla.
        const ruta = path.join(process.cwd(),'data','peliculas.json');
        const catalogo = JSON.parse(fs.readFileSync(ruta,'utf8'));
        const nuevoId = String(catalogo.reduce((max,p)=>Math.max(max,Number(p.id)||0),0)+1);
        const nueva = {id:nuevoId,titulo:ficha.title,anio:Number(ficha.release_date?.slice(0,4))||null,generos:(ficha.genres||[]).map(g=>g.name),poster:ficha.poster_path,tmdbId:String(ficha.id)};
        fs.writeFileSync(ruta,JSON.stringify([...catalogo,nueva],null,2));
        if (!plataforma.agregarPelicula(nueva)) throw new Error('No se pudo agregar la película');
        local = nueva;
      }
    }
    const fecha = new Date().toISOString();
    if (!local || !plataforma.registrarResena({peliculaId:local.id,usuario,calificacion,comentario,fecha})) throw new Error('No se pudo registrar');
    if (!historialLocal(local.id).resenas.some(r=>r.fecha===fecha && r.usuario===usuario && r.calificacion===calificacion)) throw new Error('No se confirmó la escritura en disco');
    estado = 'ok';
    revalidatePath('/peliculas');
    revalidatePath(destino);
  } catch (error) { console.error('[Reseña]',error.message); }
  redirect(`${destino}?estado=${estado}`);
}
