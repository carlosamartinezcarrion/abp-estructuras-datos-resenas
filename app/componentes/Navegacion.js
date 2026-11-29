"use client";

import { usePathname } from "next/navigation";

export default function Navegacion() {
  const ruta = usePathname();
  const enTmdb = ruta.startsWith("/peliculas-tmdb");
  const enLocal = !enTmdb && (ruta.startsWith("/peliculas") || ruta.startsWith("/pelicula/local"));

  return (
    <nav className="menu" aria-label="Principal">
      <a href="/peliculas" aria-current={enLocal ? "page" : undefined}>
        Catálogo
      </a>
      <a href="/peliculas-tmdb" aria-current={enTmdb ? "page" : undefined}>
        Catálogo TMDB
      </a>
    </nav>
  );
}
