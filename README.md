# Plataforma de Reseñas de Películas

Proyecto académico de la Universidad Nacional de Loja para la asignatura de Estructura de Datos. Consiste en una plataforma de consulta y reseñas de películas que aplica diferentes estructuras de datos y algoritmos para gestionar, buscar, ordenar y analizar información.

## 1. Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Next.js:** framework para la aplicación web.
- **React:** construcción de interfaces.
- **JavaScript:** implementación de la lógica y estructuras de datos.
- **JSON y JSONL:** almacenamiento de películas y reseñas.
- **Node.js Test Runner:** ejecución de pruebas automatizadas.

## 2. Requisitos previos

Antes de instalar el proyecto, asegúrate de tener:

- Node.js 20.9 o superior.
- npm (incluido con Node.js).
- Git.
- Un editor de código, preferiblemente Visual Studio Code.

Para comprobar las versiones instaladas:

```bash
node -v
npm -v
git --version
```

## 3. Instalación del proyecto

### 3.1. Clonar el repositorio

```bash
git clone https://github.com/carlosamartinezcarrion/abp-estructuras-datos-resenas.git
```

Ingresar a la carpeta:

```bash
cd abp-estructuras-datos-resenas
```

### 3.2. Instalar dependencias

Ejecutar:

```bash
npm ci
```

Este comando instala las dependencias definidas en `package-lock.json`.

### 3.3. Configurar variables de entorno

El proyecto incluye un archivo `.env.example` con la variable necesaria para la integración con TMDB.

Crear una copia llamada `.env.local`.

En Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

En `.env.local`, agregar el token de acceso de TMDB:

```env
TMDB_ACCESS_TOKEN=tu_token_de_acceso
```

El token es necesario para utilizar la integración con The Movie Database (TMDB). No se debe compartir ni subir a GitHub.

Si únicamente se desea trabajar con los datos locales, no es necesario configurar el token.

## 4. Ejecución de la aplicación

### 4.1. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abrir en el navegador:

http://localhost:3000

Rutas principales:

| Ruta | Descripción |
|---|---|
| `/peliculas` | Consulta del catálogo local de películas. |
| `/peliculas-tmdb` | Vista de películas mediante la integración con TMDB. |
| `/api/tmdb?q=Batman` | Consulta de películas mediante el servicio API de TMDB. |

La integración externa requiere una configuración válida del token de TMDB.

### 4.2. Construir la aplicación

Para generar la versión de producción:

```bash
npm run build
```

Para iniciar la aplicación construida:

```bash
npm start
```

## 5. Ejecución de pruebas

El proyecto utiliza el ejecutor de pruebas integrado de Node.js.

Para ejecutar todas las pruebas:

```bash
npm test
```

Para ejecutar las pruebas con información de cobertura:

```bash
npm run cobertura
```

Las pruebas se encuentran en la carpeta `test/` y verifican el funcionamiento de las estructuras de datos, algoritmos, archivos y funcionalidades del proyecto.

Entre los módulos evaluados se encuentran:

- Pilas y colas.
- Listas enlazadas.
- Búsqueda binaria.
- Ordenamiento.
- Comparadores.
- Montículos.
- Grafos.
- Manejo de archivos.
- Gestión de memoria.
- Funcionalidades de la plataforma.

## 6. Ejecución de demostraciones

Para ejecutar la demostración de las funcionalidades del proyecto:

```bash
npm run demo
```

Este comando ejecuta el archivo `demo.js`.

## 7. Ejecución de benchmarks

Los benchmarks permiten evaluar el rendimiento de los algoritmos y estructuras de datos implementados.

### 7.1. Benchmarks mediante scripts de npm

Benchmark general:

```bash
npm run bench
```

Benchmark de ordenamiento:

```bash
npm run bench:orden
```

### 7.2. Benchmarks adicionales

Los siguientes archivos se ejecutan directamente desde la raíz del proyecto:

Benchmark de búsqueda:

```bash
node --expose-gc bench/benchmarkBusqueda.js
```

Benchmark integrado de búsqueda:

```bash
node --expose-gc bench/benchmarkBusquedaIntegrado.js
```

Benchmark de montículo:

```bash
node --expose-gc bench/benchmarkMonticulo.js
```

La opción `--expose-gc` habilita el acceso explícito al recolector de basura de Node.js para las mediciones de memoria que lo utilizan.

Los resultados y archivos de comparación disponibles se encuentran en `bench/`.

**Nota:** `bench/benchmarkMemoriaGrafo.js` está pendiente de implementación y no debe ejecutarse como benchmark funcional.

## 8. Organización de carpetas

El proyecto está organizado de la siguiente manera:

```text
abp-estructuras-datos-resenas/
│
├── app/                  # Aplicación web y componentes de interfaz
│
├── bench/                # Benchmarks y resultados de rendimiento
│
├── data/                 # Datos de películas y reseñas
│
├── scripts/              # Scripts auxiliares para importar y generar datos
│
├── services/             # Servicios y lógica relacionada con las reseñas
│
├── src/                  # Implementación de estructuras de datos y algoritmos
│
├── test/                 # Pruebas automatizadas
│
├── demo.js               # Demostración del proyecto
│
├── .env.example          # Plantilla de variables de entorno
│
├── .gitignore            # Archivos excluidos del control de versiones
│
├── package.json          # Dependencias y comandos disponibles
│
├── package-lock.json     # Versiones bloqueadas de dependencias
│
├── README.md             # Documentación principal
│
├── README_DETALLE.md     # Documentación del detalle y reseñas
│
├── README_INSTALACION.md # Información complementaria de instalación
│
└── README_TMDB.md        # Documentación de integración con TMDB
```

### Descripción de las carpetas

| Carpeta | Contenido |
|---|---|
| `app/` | Páginas, componentes y funcionalidades de la interfaz web. |
| `bench/` | Archivos para medir y comparar el rendimiento de algoritmos. |
| `data/` | Archivos de almacenamiento de películas y reseñas. |
| `scripts/` | Herramientas para importar películas, obtener portadas y generar reseñas. |
| `services/` | Servicios que conectan la lógica de reseñas con la aplicación. |
| `src/` | Estructuras de datos, algoritmos y módulos principales. |
| `test/` | Pruebas automatizadas de los módulos implementados. |

## 9. Documentación complementaria

Para obtener información más específica, se pueden consultar los siguientes documentos:

- `README_INSTALACION.md`: instrucciones adicionales de instalación.
- `README_DETALLE.md`: información sobre el detalle de películas y el sistema de reseñas.
- `README_TMDB.md`: documentación de la integración con The Movie Database.

## 10. Consideraciones importantes

- No subir archivos `.env.local` ni tokens privados al repositorio.
- Instalar las dependencias antes de ejecutar la aplicación o las pruebas.
- Ejecutar los comandos desde la raíz del proyecto.
- Los datos locales se almacenan en archivos JSON y JSONL.
- La integración con TMDB depende de un token válido y de la disponibilidad del servicio externo.
- Los benchmarks deben ejecutarse de manera independiente para poder analizar sus resultados.

---

**Proyecto académico — Estructura de Datos**

Universidad Nacional de Loja.
