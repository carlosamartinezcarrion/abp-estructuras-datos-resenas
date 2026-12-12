'use strict';

// Min-Heap binario de tareas energéticas, representado en un arreglo.
// La tarea con menor consumoWh siempre queda en la raíz.
class MinHeapEnergetico {
  constructor() {
    this.datos = [];
    this.comparaciones = 0;
  }

  get tamano() {
    return this.datos.length;
  }

  estaVacio() {
    return this.datos.length === 0;
  }

  verMinimo() {
    return this.datos.length === 0 ? null : this.datos[0];
  }

  padre(i) {
    return Math.floor((i - 1) / 2);
  }

  hijoIzquierdo(i) {
    return 2 * i + 1;
  }

  hijoDerecho(i) {
    return 2 * i + 2;
  }

  intercambiar(i, j) {
    [this.datos[i], this.datos[j]] = [this.datos[j], this.datos[i]];
  }

  insertar(tarea) {
    this._validarTarea(tarea);
    this.datos.push(tarea);
    let i = this.datos.length - 1;

    // Flotación (sift-up): solo recorre el camino hasta la raíz, O(log n).
    while (i > 0) {
      const p = this.padre(i);
      this.comparaciones++;
      if (this.datos[i].consumoWh >= this.datos[p].consumoWh) break;
      this.intercambiar(i, p);
      i = p;
    }
  }

  extraerMinimo() {
    if (this.datos.length === 0) return null;

    const minimo = this.datos[0];
    const ultimo = this.datos.pop();

    if (this.datos.length > 0) {
      this.datos[0] = ultimo;
      this._hundir(0);
    }

    return minimo;
  }

  _hundir(indice) {
    let i = indice;

    // Hundimiento (sift-down): O(log n), selecciona el hijo de menor consumo.
    while (true) {
      let menor = i;
      const izq = this.hijoIzquierdo(i);
      const der = this.hijoDerecho(i);

      if (izq < this.datos.length) {
        this.comparaciones++;
        if (this.datos[izq].consumoWh < this.datos[menor].consumoWh) menor = izq;
      }

      if (der < this.datos.length) {
        this.comparaciones++;
        if (this.datos[der].consumoWh < this.datos[menor].consumoWh) menor = der;
      }

      if (menor === i) break;
      this.intercambiar(i, menor);
      i = menor;
    }
  }

  _validarTarea(tarea) {
    if (!tarea || !Number.isFinite(tarea.consumoWh) || tarea.consumoWh < 0) {
      throw new TypeError('La tarea debe tener un consumoWh numérico y no negativo.');
    }
  }
}

module.exports = { MinHeapEnergetico };
