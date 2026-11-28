import { ordenarMergeSort } from "../../src/MergeSort.js";
import { COMPARADORES } from "../../src/Comparadores.js";
import { obtenerPlataforma } from "../../services/plataforma.js";
import { buscarPeliculas } from "../../services/buscarPeliculas.js";
import Buscador from "./Buscador.js";
import Estrellas from "../componentes/Estrellas.js";

const POR_PAGINA = 24;

const OPCIONES_ORDEN = [
  { clave: "titulo", texto: "Título" },
  { clave: "anio", texto: "Año" },
  { clave: "calificacion", texto: "Calificación" },
];

function iniciales(titulo) {
  return titulo
    .split(" ")
    .filter((palabra) => palabra.length > 2 || palabra === titulo)
    .slice(0, 2)
    .map((palabra) => palabra[0].toUpperCase())
    .join("");
}

// Números de página con puntos suspensivos: 1 2 3 … 9
function numerosPagina(actual, total) {
  const set = new Set([1, total, actual - 1, actual, actual + 1]);
  const lista = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const salida = [];
  lista.forEach((n, i) => {
    if (i > 0 && n - lista[i - 1] > 1) salida.push("...");
    salida.push(n);
  });
  return salida;
}

export default async function PaginaPeliculas({ searchParams }) {
  const { orden, q, pagina } = await searchParams;
  const consulta = typeof q === "string" ? q.trim() : "";

  const plataforma = obtenerPlataforma();
  const ordenActual =
    typeof orden === "string" && Object.hasOwn(COMPARADORES, orden) ? orden : "titulo";

  const encontradas = consulta
    ? buscarPeliculas(consulta, 100)
    : plataforma.peliculas;
  const ordenadas = ordenarMergeSort(encontradas, COMPARADORES[ordenActual]);

  const totalPaginas = Math.max(1, Math.ceil(ordenadas.length / POR_PAGINA));
  const numero = Number.parseInt(pagina, 10);
  const paginaActual = Number.isInteger(numero) && numero >= 1 ? Math.min(numero, totalPaginas) : 1;
  const inicio = (paginaActual - 1) * POR_PAGINA;
  const visibles = ordenadas.slice(inicio, inicio + POR_PAGINA);

  // Los enlaces conservan la búsqueda y el orden actuales
  const enlace = (cambios) => {
    const params = new URLSearchParams();
    if (consulta) params.set("q", consulta);
    params.set("orden", cambios.orden ?? ordenActual);
    if (cambios.pagina && cambios.pagina > 1) params.set("pagina", String(cambios.pagina));
    return `?${params}`;
  };

  return (
    <main className="contenedor">
      <section className="encabezado-pagina">
        <h1>Catálogo</h1>
        <Buscador qInicial={consulta} orden={ordenActual} />
      </section>

      <div className="barra-orden">
        <nav className="orden" aria-label="Ordenar películas">
          <span>Ordenar por</span>
          {OPCIONES_ORDEN.map((o) => (
            <a
              key={o.clave}
              href={enlace({ orden: o.clave })}
              className={o.clave === ordenActual ? "activa" : ""}
            >
              {o.texto}
            </a>
          ))}
        </nav>
        <span className="conteo">
          {ordenadas.length === 0 ? (
            "0 películas"
          ) : (
            <>
              Mostrando{" "}
              <strong>
                {inicio + 1}–{inicio + visibles.length}
              </strong>{" "}
              de {ordenadas.length} {ordenadas.length === 1 ? "película" : "películas"}
            </>
          )}
        </span>
      </div>

      {consulta && (
        <p className="aviso-busqueda">
          {ordenadas.length === 0
            ? `No se encontraron películas para «${consulta}». `
            : `${ordenadas.length} ${
                ordenadas.length === 1 ? "resultado" : "resultados"
              } para «${consulta}». `}
          <a href={`?orden=${ordenActual}`}>Ver todas</a>
        </p>
      )}

      <section className="cuadricula" aria-label="Películas">
        {visibles.map((p) => (
          <article key={p.id} className="pelicula">
            <a
              href={`/pelicula/local/${encodeURIComponent(p.id)}`}
              aria-label={`Ver detalles de ${p.titulo}`}
            >
              <div className="portada marco">
                {p.poster ? (
                  <img
                    src={`https://image.tmdb.org/t/p/w500${p.poster}`}
                    alt={`Póster de ${p.titulo}`}
                    loading="lazy"
                  />
                ) : (
                  <div className="portada-vacia" style={{ "--h": (Number(p.id) * 47) % 360 }}>
                    {iniciales(p.titulo)}
                  </div>
                )}
              </div>
              <h2>{p.titulo}</h2>
            </a>

            <div className="pelicula-datos">
              {p.anio !== null && <span className="mono">{p.anio}</span>}
              {p.anio !== null && p.generos.length > 0 && <span className="separador">/</span>}
              <span className="generos">{p.generos.join(" · ")}</span>
            </div>

            {p.cantidad > 0 ? (
              <>
                <div className="nota">
                  <Estrellas valor={p.promedio} />
                  <strong>{p.promedio.toFixed(1)} / 5</strong>
                </div>
                <span className="nota-cantidad">
                  {p.cantidad} {p.cantidad === 1 ? "reseña" : "reseñas"}
                </span>
              </>
            ) : (
              <span className="sin-resenas">Sin reseñas todavía</span>
            )}
          </article>
        ))}
      </section>

      {totalPaginas > 1 && (
        <nav className="paginacion" aria-label="Páginas del catálogo">
          <span className="paginacion-texto">
            Página {paginaActual} de {totalPaginas}
          </span>
          <div className="paginacion-botones">
            {paginaActual > 1 ? (
              <a className="pag" href={enlace({ pagina: paginaActual - 1 })}>
                Anterior
              </a>
            ) : (
              <span className="pag desactivada">Anterior</span>
            )}
            {numerosPagina(paginaActual, totalPaginas).map((n, i) =>
              n === "..." ? (
                <span key={`p${i}`} className="pag-puntos">
                  …
                </span>
              ) : (
                <a
                  key={n}
                  className={`pag numero${n === paginaActual ? " actual" : ""}`}
                  href={enlace({ pagina: n })}
                  aria-current={n === paginaActual ? "page" : undefined}
                >
                  {n}
                </a>
              )
            )}
            {paginaActual < totalPaginas ? (
              <a className="pag" href={enlace({ pagina: paginaActual + 1 })}>
                Siguiente
              </a>
            ) : (
              <span className="pag desactivada">Siguiente</span>
            )}
          </div>
        </nav>
      )}
    </main>
  );
}
