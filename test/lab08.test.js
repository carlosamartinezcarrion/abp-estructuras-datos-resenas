'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { MinHeapEnergetico } = require('../lab08_min_heap');
const { extraerMenorConsumoLineal } = require('../lab08_planificador_lineal');

function verificarInvariante(heap) {
  for (let i = 1; i < heap.datos.length; i++) {
    const padre = Math.floor((i - 1) / 2);
    assert.ok(
      heap.datos[padre].consumoWh <= heap.datos[i].consumoWh,
      `Violación de heap property en índice ${i}`
    );
  }
}

test('MinHeapEnergetico mantiene la propiedad tras cada inserción', () => {
  const heap = new MinHeapEnergetico();
  const consumos = [8.4, 2.1, 7.7, 1.3, 5.2, 0.9, 2.1];

  for (let i = 0; i < consumos.length; i++) {
    heap.insertar({ id: `T-${i}`, consumoWh: consumos[i] });
    verificarInvariante(heap);
  }

  assert.equal(heap.verMinimo().consumoWh, 0.9);
});

test('extraerMinimo entrega las tareas en orden no decreciente y conserva la invariante', () => {
  const heap = new MinHeapEnergetico();
  const consumos = [9, 3, 6, 1, 8, 2, 5, 4, 7];
  for (let i = 0; i < consumos.length; i++) {
    heap.insertar({ id: `T-${i}`, consumoWh: consumos[i] });
  }

  const extraidos = [];
  while (!heap.estaVacio()) {
    extraidos.push(heap.extraerMinimo().consumoWh);
    verificarInvariante(heap);
  }

  assert.deepEqual(extraidos, [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.equal(heap.extraerMinimo(), null);
});

test('rechaza tareas sin consumoWh válido', () => {
  const heap = new MinHeapEnergetico();
  assert.throws(() => heap.insertar({ id: 'T-x', consumoWh: NaN }), TypeError);
  assert.throws(() => heap.insertar({ id: 'T-x', consumoWh: -1 }), TypeError);
});

test('planificador lineal extrae el mínimo y cuenta comparaciones', () => {
  const tareas = [
    { id: 'T-1', consumoWh: 6 },
    { id: 'T-2', consumoWh: 1 },
    { id: 'T-3', consumoWh: 4 },
  ];
  const estadisticas = { comparaciones: 0 };

  assert.equal(extraerMenorConsumoLineal(tareas, estadisticas).id, 'T-2');
  assert.equal(estadisticas.comparaciones, 2);
});

const { generarTareas } = require('../lab08_datos');
const { medirLineal, medirHeap } = require('../lab08_benchmark');
test('ambos planificadores extraen las mismas prioridades e IDs, incluidos empates', () => {
  const lote = generarTareas(300).concat([{id:'empate1',consumoWh:0},{id:'empate2',consumoWh:0}]);
  const copia = lote.slice(), heap = new MinHeapEnergetico();
  lote.forEach(t => { heap.insertar(t); verificarInvariante(heap); });
  const ids = [];
  while (copia.length) {
    const a = extraerMenorConsumoLineal(copia), b = heap.extraerMinimo();
    assert.equal(a.consumoWh,b.consumoWh);
    ids.push(b.id); verificarInvariante(heap);
  }
  assert.deepEqual(ids.sort(), lote.map(t=>t.id).sort());
  assert.equal(heap.verMinimo(),null);
});
test('generación reproducible y métricas equivalentes, incluidos lotes vacíos', () => {
  assert.deepEqual(generarTareas(100,42), generarTareas(100,42));
  for (const n of [0,1,100]) {
    const lote = generarTareas(n), a = medirLineal(lote), b = medirHeap(lote);
    assert.equal(a.despachadas,n); assert.equal(b.despachadas,n);
    assert.equal(a.comparaciones,n*(n-1)/2 || 0);
    assert.ok(Math.abs(a.energiaTotalWh-b.energiaTotalWh)<1e-6);
  }
});
