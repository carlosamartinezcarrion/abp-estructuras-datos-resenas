'use strict';

const { performance } = require('node:perf_hooks');
const { generarTareas } = require('./lab08_datos');

// Busca el mínimo recorriendo todas las tareas y luego lo elimina del arreglo.
// La búsqueda y el desplazamiento de splice son lineales por despacho.
function extraerMenorConsumoLineal(tareas, estadisticas = { comparaciones: 0 }) {
  if (tareas.length === 0) return null;

  let indiceMinimo = 0;
  for (let i = 1; i < tareas.length; i++) {
    estadisticas.comparaciones++;
    if (tareas[i].consumoWh < tareas[indiceMinimo].consumoWh) indiceMinimo = i;
  }

  return tareas.splice(indiceMinimo, 1)[0];
}

function despacharTodasLineal(tareas) {
  const estadisticas = { comparaciones: 0, energiaTotalWh: 0, despachadas: 0 };
  let tarea;

  while ((tarea = extraerMenorConsumoLineal(tareas, estadisticas)) !== null) {
    estadisticas.energiaTotalWh += tarea.consumoWh;
    estadisticas.despachadas++;
  }

  return estadisticas;
}

if (require.main === module) {
  const tareas = generarTareas(20000);
  const inicio = performance.now();
  const resultado = despacharTodasLineal(tareas);
  const fin = performance.now();

  console.log(`[Lineal] Despacho completo en ${(fin - inicio).toFixed(2)} ms`);
  console.log(`[Lineal] Comparaciones acumuladas: ${resultado.comparaciones}`);
  console.log(`[Lineal] Energía total despachada: ${resultado.energiaTotalWh.toFixed(2)} Wh`);
}

module.exports = { extraerMenorConsumoLineal, despacharTodasLineal };
