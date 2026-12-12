'use strict';
const { performance } = require('node:perf_hooks');
const { MinHeapEnergetico } = require('./lab08_min_heap');
const { generarTareas } = require('./lab08_datos');
const { despacharTodasLineal } = require('./lab08_planificador_lineal');

function medirLineal(lote) {
  const inicio = performance.now();
  const resultado = despacharTodasLineal(lote.slice());
  return { ...resultado, tiempoMs: performance.now() - inicio };
}
function medirHeap(lote) {
  const inicio = performance.now();
  const heap = new MinHeapEnergetico();
  for (const tarea of lote) heap.insertar(tarea);
  let energiaTotalWh = 0, despachadas = 0, tarea;
  while ((tarea = heap.extraerMinimo()) !== null) {
    energiaTotalWh += tarea.consumoWh;
    despachadas++;
  }
  return { comparaciones: heap.comparaciones, energiaTotalWh, despachadas,
    tiempoMs: performance.now() - inicio };
}
function comparar(n, repeticiones = 5) {
  const lote = generarTareas(n, 2026 + n);
  const resultados = { Lineal: [], 'Min-Heap': [] };
  for (let i = 0; i < repeticiones; i++) {
    const a = i % 2 ? medirHeap(lote) : medirLineal(lote);
    const b = i % 2 ? medirLineal(lote) : medirHeap(lote);
    const [lineal, heap] = i % 2 ? [b, a] : [a, b];
    if (lineal.despachadas !== n || heap.despachadas !== n ||
        Math.abs(lineal.energiaTotalWh - heap.energiaTotalWh) > 1e-6 ||
        lineal.comparaciones !== n * (n - 1) / 2) throw Error('Resultados inconsistentes');
    resultados.Lineal.push(lineal);
    resultados['Min-Heap'].push(heap);
  }
  return Object.entries(resultados).map(([nombre, filas]) => {
    const tiempos = filas.map(f => f.tiempoMs).sort((a,b) => a-b);
    return { n, nombre, ...filas[0], tiempoMs: tiempos[Math.floor(tiempos.length/2)], repeticiones };
  });
}
if (require.main === module) {
  medirLineal(generarTareas(1000)); medirHeap(generarTareas(1000));
  const filas = [1000, 5000, 20000].flatMap(n => comparar(n));
  if (process.argv.includes('--csv')) {
    console.log('n,planificador,tiempo_mediana_ms,comparaciones,despachadas,energia_total_Wh,repeticiones');
    for (const r of filas) {
      console.log([r.n,r.nombre,r.tiempoMs.toFixed(3),r.comparaciones,r.despachadas,r.energiaTotalWh.toFixed(2),r.repeticiones].join(','));
    }
  } else {
    const entero = new Intl.NumberFormat('es-EC', {maximumFractionDigits: 0});
    const decimal = (v, d) => new Intl.NumberFormat('es-EC', {minimumFractionDigits:d, maximumFractionDigits:d}).format(v);
    console.log('\nAPE08 | COLAS DE PRIORIDAD - BENCHMARK');
    console.log('Mediana de 5 repeticiones por algoritmo y lote.\n');
    console.table(filas.map(r => ({
      'Tareas': entero.format(r.n),
      'Planificador': r.nombre,
      'Tiempo (ms)': decimal(r.tiempoMs, 3),
      'Comparaciones': entero.format(r.comparaciones),
      'Despachadas': entero.format(r.despachadas),
      'Energia (Wh)': decimal(r.energiaTotalWh, 2),
      'Aceleracion': r.nombre === 'Lineal' ? 'Base' : decimal(filas.find(f => f.n === r.n && f.nombre === 'Lineal').tiempoMs / r.tiempoMs, 2) + 'x'
    })));
    console.log('Energia estimada de las tareas; no es consumo electrico medido.');
  }
}
module.exports = { medirLineal, medirHeap, comparar };
