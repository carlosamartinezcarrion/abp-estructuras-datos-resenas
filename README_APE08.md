# APE08 — Colas de prioridad y Code Freeze | Grupo 01

Módulo experimental CommonJS independiente del Max-Heap de películas. Basado en el código del compañero, con benchmark y pruebas ampliados. No requiere dependencias externas.

## Archivos
- `lab08_datos.js`: generador reproducible (semilla 2026+n en benchmark).
- `lab08_planificador_lineal.js`: búsqueda y eliminación del mínimo.
- `lab08_min_heap.js`: inserción, flotación, extracción, hundimiento y validación.
- `lab08_benchmark.js`: comparación de ambos planificadores.
- `test/lab08.test.js`: seis pruebas automatizadas.
- `metricas/Cuadro_Comparativo_Rendimiento_U2_APE08.csv`: resultados reales de referencia, Node.js 22.16.0, entorno de ejecución Linux.

## Integración
Desde la raíz del repositorio, copiar los cuatro JS, README_APE08.md, la prueba dentro de test/ y el CSV dentro de metricas/. Comparar primero si ya existen. No reemplazar README.md ni package.json. Añadir al README principal un enlace a este documento.

## Ejecución
```bash
node lab08_planificador_lineal.js
node --test test/lab08.test.js
node lab08_benchmark.js | tee metricas/Cuadro_Comparativo_Rendimiento_U2_APE08.csv
npm test
```
El último comando se ejecuta dentro del proyecto de películas. Se verificaron 95 pruebas aprobadas en la copia local codigo_fuente_Grupo01_final.zip con este módulo añadido.

## Metodología
Cada tamaño (1000, 5000, 20000) utiliza el mismo lote para ambos métodos. Se realiza calentamiento y cinco repeticiones, alternando el orden de ejecución; se informa la mediana. Se incluye la copia inicial del arreglo lineal y la construcción del heap. Se excluye la generación del lote. El contador lineal registra n(n-1)/2 comparaciones reales, sin contar desplazamientos de splice. El Heap registra comparaciones entre prioridades. Los Wh son carga sintética estimada, no consumo medido del procesador. Los empates no garantizan orden FIFO. Los tiempos varían por equipo. No mezclar estas métricas con las capturas anteriores del informe; actualizar el cuadro grupal y las evidencias con una ejecución consistente.

## Git y congelamiento
Revisar git status y git diff antes de agregar archivos. Desde developer actualizado y con autorización del equipo:
```bash
git add lab08_datos.js lab08_planificador_lineal.js lab08_min_heap.js lab08_benchmark.js test/lab08.test.js metricas/Cuadro_Comparativo_Rendimiento_U2_APE08.csv README_APE08.md README.md
git diff --cached --stat
git commit -m "APE08: planificador por Min-Heap"
git push origin developer
```
No incluir node_modules, .next ni credenciales. Después de aprobar el commit definitivo, verificar etiquetas con git fetch origin --tags y git tag -l. Si la etiqueta solicitada no existe, crearla sobre el commit aprobado (en main si el equipo así lo exige):
```bash
git tag -a v2.0-codefreeze-u2 -m "Congelamiento de código Unidad 02"
git push origin v2.0-codefreeze-u2
```
No modificar etiquetas existentes. El ZIP no realiza commits ni push. El informe y el cuadro grupal deben actualizarse por separado.
