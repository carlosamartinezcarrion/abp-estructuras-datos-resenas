'use strict';
// Autor: Emily Salas. Pruebas de aceptación de las actividades 1 y 2.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { PlataformaValoraciones, categorizar } = require('../src/plataformaValoraciones');
const resena = (id, calificacion) => ({ peliculaId: id, usuario: 'prueba', calificacion, fecha: '2026-11-28' });

// Actividad 1: la cola descarta elementos, pero no las calificaciones históricas.
test('Valoración histórica y película sin reseñas', () => {
  const p = new PlataformaValoraciones({ capacidadResenas: 2 });
  p.agregarPelicula({ id: 1, titulo: 'Uno' });
  assert.equal(p.consultar(1).categoria, 'sin calificaciones');
  assert.equal(p.consultar(1).promedio, 0);
  assert.equal(p.consultar(1).cantidad, 0);
  for (const nota of [1, 2, 5, 4]) assert.equal(p.registrarResena(resena(1, nota)), true);
  assert.equal(p.registrarResena(resena(1, 8)), false);
  const d = p.consultar(1);
  assert.equal(d.promedio, 3);
  assert.equal(d.cantidad, 4);
  assert.equal(d.categoria, 'regular');
  assert.deepEqual(d.ultimasResenas.map(r => r.calificacion), [5, 4]);
  assert.equal(categorizar(4, 1), 'destacada');
  assert.equal(categorizar(2.99, 1), 'baja');
});

// Actividad 2: archivos reales temporales, 100000 películas y 200000 reseñas.
test('Carga, indexación y consulta de 100000 películas', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pelis-emily-'));
  try {
    const catalogo = path.join(dir, 'peliculas.json');
    const reseñas = path.join(dir, 'resenas.jsonl');
    const total = 100000;
    fs.writeFileSync(catalogo, JSON.stringify(Array.from({ length: total }, (_, i) => ({ id: i + 1, titulo: `Película ${i + 1}` }))));
    fs.writeFileSync(reseñas, Array.from({ length: total }, (_, i) => [JSON.stringify(resena(i + 1, 3)), JSON.stringify(resena(i + 1, 5))].join('\n')).join('\n') + '\n');
    const p = new PlataformaValoraciones();
    const inicio = performance.now();
    const resultado = p.cargarCatalogo(catalogo, reseñas);
    assert.equal(resultado.error, undefined);
    assert.equal(resultado.peliculas.cargadas, total);
    assert.equal(resultado.resenas.aceptadas, total * 2);
    assert.equal(p.indice.size, total);
    for (let id = 1; id <= total; id++) {
      const d = p.consultar(id);
      assert.equal(d.id, String(id));
      assert.equal(d.promedio, 4);
      assert.equal(d.cantidad, 2);
      assert.equal(d.categoria, 'destacada');
    }
    assert.equal(p.consultar(total + 1).existe, false);
    assert.equal(p.agregarPelicula({ id: 1, titulo: 'Duplicada' }), false);
    console.log(`Carga y consultas: ${(performance.now() - inicio).toFixed(0)} ms`);
    assert.ok(new PlataformaValoraciones().cargarCatalogo('inexistente.json', reseñas).error);
    assert.ok(new PlataformaValoraciones().cargarCatalogo(catalogo, 'inexistente.jsonl').error);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
