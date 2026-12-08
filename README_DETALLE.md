# Ficha de películas

El módulo ya está integrado. Sigue el README principal para ejecutar la aplicación y pulsa una portada.

La ficha consulta TMDB bajo demanda, muestra comentarios externos en inglés y lee el historial local de data/resenas.jsonl. Los IDs locales no son IDs TMDB; se busca coincidencia por póster o título y año inequívocos. Las nuevas películas reseñadas se incorporan a data/peliculas.json con tmdbId explícito. No se modifican estructuras de datos originales. El almacenamiento existente es para ejecución local, no para despliegues concurrentes o de solo lectura. Mantener public/tmdb-logo.svg oficial. No se incluye token.

