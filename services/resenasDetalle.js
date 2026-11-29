import fs from 'node:fs';
import { cargarJSONL } from '../src/archivos.js';
import { obtenerPlataforma } from './plataforma.js';
import path from 'node:path';
export function buscarLocal(ficha) {
  const lista = obtenerPlataforma().peliculas;
  const catalogo = JSON.parse(fs.readFileSync(path.join(process.cwd(),'data','peliculas.json'),'utf8'));
  const vinculo = catalogo.find(p => p.tmdbId != null && String(p.tmdbId) === String(ficha.id));
  if (vinculo) return lista.find(p => p.id === String(vinculo.id)) || null;
  const porPoster = lista.filter(p => ficha.poster_path && p.poster === ficha.poster_path);
  if (porPoster.length === 1) return porPoster[0];
  const normal = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const anio = Number(ficha.release_date?.slice(0,4));
  const exactas = lista.filter(p => anio && p.anio === anio && [ficha.title,ficha.original_title].some(t => normal(t) === normal(p.titulo)));
  return exactas.length === 1 ? exactas[0] : null;
}
export function historialLocal(id) {
  const { registros, error } = cargarJSONL(path.join(process.cwd(),'data','resenas.jsonl'));
  const resenas = registros.filter(r => r && String(r.peliculaId) === String(id) && Number.isFinite(r.calificacion) && r.calificacion >= .5 && r.calificacion <= 5 && r.usuario && !Number.isNaN(Date.parse(r.fecha))).reverse();
  return { resenas, error, promedio: resenas.length ? resenas.reduce((s,r)=>s+r.calificacion,0)/resenas.length : null };
}

export function idExternoGuardado(id) {
  const catalogo = JSON.parse(fs.readFileSync(path.join(process.cwd(),'data','peliculas.json'),'utf8'));
  return catalogo.find(p=>String(p.id)===String(id))?.tmdbId || null;
}
