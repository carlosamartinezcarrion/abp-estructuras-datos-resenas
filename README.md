# Plataforma de Reseñas de Películas

Proyecto académico de la Universidad Nacional de Loja para la asignatura de Estructura de Datos. Plataforma de consulta y reseñas de películas que aplica estructuras de datos y algoritmos para gestionar, buscar, ordenar y analizar información.

## 1. Tecnologías utilizadas

- Node.js, JavaScript, Next.js y React.
- JSON y JSONL para persistencia local.
- Node.js Test Runner para pruebas automatizadas.

## 2. Requisitos previos

Node.js 20.9 o superior (se recomienda Node.js 22 LTS), npm y conexión a Internet para instalar dependencias. Git solo es necesario si se clona el repositorio. Un editor de código es opcional.

```bash
node -v
npm -v
```

## 3. Instalación del proyecto

### 3.1. Obtener el código

Si recibiste el ZIP de entrega, descomprímelo y abre una terminal dentro de `codigo_fuente`, donde se encuentra `package.json`. No necesitas clonar otro repositorio.

Alternativamente, para trabajar con la rama de desarrollo:

```bash
git clone -b developer https://github.com/carlosamartinezcarrion/abp-estructuras-datos-resenas.git
cd abp-estructuras-datos-resenas
```

### 3.2. Instalar dependencias

```bash
npm ci
```

Este comando instala las versiones de `package-lock.json`. No se distribuye `node_modules`.

### 3.3. Configurar TMDB (opcional para el catálogo local)

Linux/macOS:

```bash
cp .env.example .env.local
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Obtén un API Read Access Token en la configuración de API de tu cuenta de [TMDB](https://www.themoviedb.org/settings/api) y edita `.env.local`:

```env
TMDB_ACCESS_TOKEN=tu_token_de_acceso
```

No publiques este archivo ni el token. Sin token puedes consultar los datos locales; los detalles externos no estarán disponibles y las portadas remotas requieren Internet. La vista externa puede mostrar un aviso de conexión o credenciales.

Para completar la atribución visual, descarga el logotipo oficial desde https://www.themoviedb.org/about/logos y guárdalo como `public/tmdb-logo.svg` (crea la carpeta `public` si no existe). El componente incluye atribución textual cuando no hay logo. El logo oficial no viene en este ZIP.

## 4. Ejecución de la aplicación

```bash
npm run dev
```

Abre http://localhost:3000 (o el puerto indicado por Next.js).

| Ruta | Descripción |
|---|---|
| `/peliculas` | Catálogo local, búsqueda y ordenamiento. |
| `/peliculas-tmdb` | Catálogo externo TMDB. |
| `/api/tmdb?q=Batman` | Consulta externa en JSON. |
| `/pelicula/local/171` | Ejemplo de ficha local y reseñas. |

Pulsa una portada para consultar la ficha y registrar una reseña. Los datos se guardan en `data/resenas.jsonl`; conserva una copia si deseas restaurar los datos iniciales. Ejecuta la aplicación en un directorio con permisos de escritura.

Para producción:

```bash
npm run build
npm start
```

## 5. Ejecución de pruebas

```bash
npm test
npm run cobertura
```

Las pruebas verifican pilas, colas, listas, búsquedas, ordenamiento, comparadores, montículos, archivos, memoria y plataforma. Incluyen una prueba sintética de 100 000 películas con reseñas. No requieren token TMDB. No se incluyen módulos de grafos en esta entrega.

## 6. Demostración

```bash
npm run demo
```

## 7. Benchmarks

Ejecutar por separado desde la raíz:

```bash
npm run bench
npm run bench:orden
node --expose-gc bench/benchmarkBusqueda.js
node --expose-gc bench/benchmarkBusquedaIntegrado.js
node --expose-gc bench/benchmarkMonticulo.js
```

`--expose-gc` habilita el acceso explícito al recolector de basura. Los CSV disponibles están en `bench/`; las mediciones dependen del equipo. No se incluye `benchmarkMemoriaGrafo.js`.

## 8. Organización de carpetas

```text
codigo_fuente/
├── app/                  # Aplicación web
├── bench/                # Benchmarks y resultados
├── data/                 # Catálogo y reseñas iniciales
├── scripts/              # Herramientas auxiliares
├── services/             # Servicios de aplicación y TMDB
├── src/                  # Estructuras de datos y algoritmos
├── test/                 # Pruebas automatizadas
├── demo.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── README_DETALLE.md
├── README_INSTALACION.md
└── README_TMDB.md
```

## 9. Documentación complementaria

- `README_INSTALACION.md`: instalación.
- `README_DETALLE.md`: fichas y reseñas.
- `README_TMDB.md`: integración externa.

## 10. Consideraciones importantes

- Ejecuta todos los comandos desde la raíz del proyecto.
- No compartas `.env.local`, dependencias instaladas ni cachés.
- Si `npm ci` falla, verifica la conexión al registro npm y la versión de Node.js; conserva el archivo de bloqueo.
- La persistencia local está diseñada para un solo proceso, con permisos de escritura.
- TMDB requiere credenciales válidas y disponibilidad del servicio.

### Trazabilidad y verificación de la entrega

Base: ZIP del commit `d319f1ec35ff5d7950a475a5be58bf087606d50f`, con README actualizado según el texto proporcionado. Se corrigió una importación de prueba sensible a mayúsculas y se adaptaron dos pruebas al catálogo actual. No se modificaron los algoritmos ni los datos originales. En Node.js 22.16.0 se aprobaron 89 de 89 pruebas y se ejecutó la demostración. La instalación de dependencias no pudo completarse en el entorno de revisión por falta de acceso al registro/caché; la ejecución web, producción y TMDB quedan pendientes de validación en un equipo con Internet.

**Proyecto académico — Estructura de Datos, Universidad Nacional de Loja.**
