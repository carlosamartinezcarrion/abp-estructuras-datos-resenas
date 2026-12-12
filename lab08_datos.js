'use strict';

// Generador reproducible: ambos planificadores reciben exactamente el mismo lote.
function crearGenerador(semilla) {
  let estado = semilla >>> 0;
  return function siguiente() {
    estado = (Math.imul(estado, 1664525) + 1013904223) >>> 0;
    return estado / 4294967296;
  };
}

function generarTareas(cantidad, semilla = 2026) {
  const aleatorio = crearGenerador(semilla);
  const tareas = new Array(cantidad);

  for (let i = 0; i < cantidad; i++) {
    tareas[i] = {
      id: `T-${i + 1}`,
      proceso: 'lote_de_computo',
      consumoWh: Math.round(aleatorio() * 10000) / 100,
    };
  }

  return tareas;
}

module.exports = { generarTareas };
