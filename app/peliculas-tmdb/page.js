/** Autor: Emily Salas. Vista independiente del catálogo externo. */
import { obtenerPeliculas } from '../../services/tmdb.js';
import AtribucionTMDB from '../componentes/AtribucionTMDB.js';
import { IconoBusqueda } from '../componentes/Icono.js';

const formatoVotos = new Intl.NumberFormat('es-EC');

export default async function PaginaTMDB({ searchParams }) {
  const params = await searchParams;
  const q = typeof params.q === 'string' ? params.q.trim() : '';
  const numero = Number(params.page || 1);
  const pagina = Number.isInteger(numero) && numero >= 1 && numero <= 500 ? numero : 1;
  let datos;
  try {
    datos = await obtenerPeliculas(q, pagina);
  } catch (error) {
    console.error('[TMDB]', error.message);
  }
  const enlace = (n) => `?${new URLSearchParams({ q, page: String(n) })}`;

  return (
    <main className="contenedor">
      <section className="encabezado-pagina">
        <div>
          <div className="sobretitulo">
            <span className="sello">Base externa</span>
            <span>The Movie Database</span>
          </div>
          <h1>Catálogo TMDB</h1>
        </div>
      </section>

      <div className="consola">
        <form action="/peliculas-tmdb" role="search">
          <label className="consola-campo">
            <IconoBusqueda />
            <input name="q" defaultValue={q} placeholder="Buscar película" aria-label="Buscar película en TMDB" />
          </label>
          <button className="boton-accion">Buscar</button>
        </form>
      </div>

      {!datos ? (
        <p className="error-tmdb" role="alert">
          No se pudo consultar TMDB. Revisa el token y la conexión.
        </p>
      ) : (
        <>
          <section className="cuadricula cuadricula-tmdb" aria-label="Resultados de TMDB">
            {datos.peliculas.map((p) => (
              <article className="pelicula" key={p.id}>
                <a href={`/pelicula/tmdb/${p.id}`} aria-label={`Ver detalles de ${p.titulo}`}>
                  <div className="portada marco">
                    {p.poster && (
                      <img
                        src={`https://image.tmdb.org/t/p/w500${p.poster}`}
                        alt={`Póster de ${p.titulo}`}
                        loading="lazy"
                      />
                    )}
                    <span className="etiqueta-portada">TMDB #{p.id}</span>
                  </div>
                  <h2>{p.titulo}</h2>
                </a>
                <div className="pelicula-datos">
                  <span className="mono">{p.anio || 'Sin año'}</span>
                </div>
                <div className="nota-tmdb">
                  <strong>
                    {p.promedioTMDB === null ? 'Sin calificaciones' : `★ ${p.promedioTMDB.toFixed(2)} / 5`}
                  </strong>
                  <span>{formatoVotos.format(p.cantidadTMDB)} votos</span>
                  <span>{p.categoria}</span>
                </div>
              </article>
            ))}
          </section>

          {!datos.peliculas.length && <p className="error-tmdb">No hay resultados.</p>}

          <nav className="bloque-paginas" aria-label="Páginas de resultados">
            <div className="paginacion-botones">
              {pagina > 1 ? (
                <a className="pag" href={enlace(pagina - 1)}>
                  Anterior
                </a>
              ) : (
                <span className="pag desactivada">Anterior</span>
              )}
              {pagina < datos.totalPaginas ? (
                <a className="pag" href={enlace(pagina + 1)}>
                  Siguiente
                </a>
              ) : (
                <span className="pag desactivada">Siguiente</span>
              )}
            </div>
            <span className="estado">
              Página <b>{pagina}</b> de {datos.totalPaginas}
            </span>
          </nav>
        </>
      )}

      <AtribucionTMDB />
    </main>
  );
}
