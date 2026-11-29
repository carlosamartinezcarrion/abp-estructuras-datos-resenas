# Proyecto completo — instalación
1. Extraer el ZIP en una carpeta nueva.
2. Copiar `.env.example` a `.env.local` y colocar el API Read Access Token de TMDB (o copiar el archivo privado del proyecto anterior).
3. Ejecutar `npm ci`, `npm test`, `npm run dev`.
4. Abrir http://localhost:3000/peliculas o http://localhost:3000/peliculas-tmdb y pulsar una portada.
5. Descargar el logotipo oficial de https://www.themoviedb.org/about/logos y guardarlo como `public/tmdb-logo.svg`.

Se conservan los datos locales originales. Se excluyen dependencias, caché y credenciales. Las reseñas externas se consultan en inglés. Se adaptaron dos pruebas de ordenamiento al catálogo variable y se corrigió una importación sensible a mayúsculas. El servicio utiliza PlataformaValoraciones. Las 89 pruebas unitarias pasan; la conexión real a TMDB y la interfaz no se han validado aquí. No compartir el token. El almacenamiento local está pensado para desarrollo en un solo proceso.
