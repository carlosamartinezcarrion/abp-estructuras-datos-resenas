# Integración TMDB — Emily Salas

El módulo ya está integrado. Sigue el README principal para instalar el proyecto.

En .env.local agregar TMDB_ACCESS_TOKEN=tu_token (o conservar TMDB_TOKEN si ya existe). Descargar el logotipo oficial desde https://www.themoviedb.org/about/logos y guardarlo como public/tmdb-logo.svg. Reiniciar npm run dev. Abrir /api/tmdb?q=Batman para JSON y /peliculas-tmdb para la vista externa. /peliculas conserva los datos y reseñas locales. Esta integración no importa votos externos como reseñas locales ni prueba capacidad de 100000 registros. No incluye token ni logo oficial. No se ha probado contra la API real.

