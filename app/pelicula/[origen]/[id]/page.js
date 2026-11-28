
import { notFound } from 'next/navigation';
import { obtenerFicha, resolverIdTMDB } from '../../../../services/tmdb.js';
import { obtenerPlataforma } from '../../../../services/plataforma.js';
import { buscarLocal, historialLocal, idExternoGuardado } from '../../../../services/resenasDetalle.js';
import { guardarResena } from './actions.js';
import Estrellas from '../../../componentes/Estrellas.js';
import AtribucionTMDB from '../../../componentes/AtribucionTMDB.js';
import SelectorEstrellas from '../../../componentes/SelectorEstrellas.js';
import PestanasResenas from '../../../componentes/PestanasResenas.js';
import { IconoVolver } from '../../../componentes/Icono.js';

export const dynamic = 'force-dynamic';

const imagen = (p, t = 'w500') => `https://image.tmdb.org/t/p/${t}${p}`;
const formatoVotos = new Intl.NumberFormat('es-EC');

function Resena({ autor, fecha, nota, texto, alterno = false }) {
  const inicial = String(autor || '?').trim().charAt(0).toUpperCase() || '?';
  return (
    <article className="resena">
      <div className="resena-autor">
        <div className={`avatar${alterno ? ' alt' : ''}`}>{inicial}</div>
        <div>
          <div className="resena-nombre">{autor}</div>
          {fecha && <div className="resena-fecha">{fecha}</div>}
          {nota != null && (
            <div className="resena-nota">
              <Estrellas valor={nota} />
              <span>{nota.toFixed(1)} / 5</span>
            </div>
          )}
        </div>
      </div>
      <p className="resena-texto">{texto}</p>
    </article>
  );
}

function Valoracion({ titulo, clase, nota, pie }) {
  return (
    <div className="valoracion">
      <div className={`valoracion-titulo ${clase}`}>{titulo}</div>
      <div className="valoracion-numero">
        {nota == null ? (
          <strong className="sin-nota">Sin calificaciones</strong>
        ) : (
          <>
            <strong>{nota.toFixed(1)}</strong>
            <span>/ 5.0</span>
          </>
        )}
      </div>
      <div className="valoracion-pie">
        <Estrellas valor={nota ?? 0} grande />
        <span>{pie}</span>
      </div>
    </div>
  );
}

export default async function Detalle({ params, searchParams }) {
  const { origen, id } = await params;
  const { estado, page, tab } = await searchParams;
  if (!['local', 'tmdb'].includes(origen) || !/^\d+$/.test(id)) notFound();
  const pagina = Math.max(1, Math.min(500, parseInt(page, 10) || 1));
  let local = origen === 'local' ? obtenerPlataforma().peliculas.find((p) => p.id === id) : null;
  if (origen === 'local' && !local) notFound();
  let ficha = null;
  try {
    const externo = origen === 'tmdb' ? id : (idExternoGuardado(id) || await resolverIdTMDB(local));
    if (externo) ficha = await obtenerFicha(externo, pagina);
    if (ficha && !local) local = buscarLocal(ficha);
  } catch (e) {
    console.error('[Ficha TMDB]', e.message);
  }
  const historial = local ? historialLocal(local.id) : { resenas: [], promedio: null };
  const titulo = ficha?.title || local?.titulo || 'Película no disponible';
  const poster = ficha?.poster_path || local?.poster;
  const equipo = ficha?.credits?.crew || [];
  const nombres = (roles) =>
    [...new Set(equipo.filter((p) => roles.includes(p.job)).map((p) => p.name))].join(', ');
  const direccion = nombres(['Director']);
  const guion = nombres(['Writer', 'Screenplay', 'Story', 'Novel', 'Author']);
  const produccion = nombres(['Producer', 'Executive Producer']);
  const generos = ficha?.genres?.map((g) => g.name) || local?.generos || [];
  const anio = ficha?.release_date?.slice(0, 4) || local?.anio;
  const reparto = (ficha?.credits?.cast || []).slice(0, 16);
  const volver = origen === 'local' ? '/peliculas' : '/peliculas-tmdb';
  const notaTmdb = ficha?.vote_count > 0 ? ficha.vote_average / 2 : null;
  const paginasExternas = Math.min(500, ficha?.resenas?.total_pages || 0);

  const locales = (
    <>
      {historial.error && <p className="vacio">No se pudo leer el archivo de reseñas.</p>}
      {!historial.resenas.length && !historial.error && <p className="vacio">Sin reseñas locales todavía.</p>}
      <div className="lista-resenas">
        {historial.resenas.map((r, i) => (
          <Resena
            key={i}
            autor={r.usuario}
            fecha={String(r.fecha).slice(0, 10)}
            nota={r.calificacion}
            texto={r.comentario}
          />
        ))}
      </div>
    </>
  );

  const externas = (
    <>
      <p className="nota-externa">
        Comentarios externos en su idioma original; calificaciones convertidas a escala de 5.
      </p>
      {!ficha?.resenas ? (
        <p className="vacio">No se pudieron consultar las reseñas externas.</p>
      ) : !ficha.resenas.results?.length ? (
        <p className="vacio">No hay reseñas disponibles en la consulta en inglés.</p>
      ) : (
        <div className="lista-resenas">
          {ficha.resenas.results.map((r) => (
            <Resena
              key={r.id}
              alterno
              autor={r.author}
              fecha={r.created_at?.slice(0, 10)}
              nota={r.author_details?.rating == null ? null : r.author_details.rating / 2}
              texto={r.content}
            />
          ))}
        </div>
      )}
      {(pagina > 1 || pagina < paginasExternas) && (
        <nav className="paginacion-resenas" aria-label="Páginas de reseñas de TMDB">
          {pagina > 1 ? <a href={`?page=${pagina - 1}&tab=tmdb`}>Anterior</a> : <span />}
          {pagina < paginasExternas ? <a href={`?page=${pagina + 1}&tab=tmdb`}>Siguiente</a> : <span />}
        </nav>
      )}
    </>
  );

  return (
    <main className="contenedor">
      <div className="detalle-barra">
        <a href={volver} className="volver">
          <IconoVolver />
          Volver al catálogo
        </a>
      </div>

      <section className="ficha">
        <div className="ficha-poster">
          <div className="ficha-marco">
            {poster && <img src={imagen(poster)} alt={`Póster de ${titulo}`} />}
          </div>
        </div>

        <div className="ficha-texto">
          <div className="ficha-meta">
            <span>{anio || 'Año no disponible'}</span>
            <span>/</span>
            <span>{ficha?.runtime ? `${ficha.runtime} min` : 'Duración no disponible'}</span>
          </div>
          <h1>{titulo}</h1>
          {generos.length > 0 && (
            <div className="chips">
              {generos.map((g) => (
                <span className="chip" key={g}>
                  {g}
                </span>
              ))}
            </div>
          )}
          <p className="sinopsis">{ficha?.overview || 'Sinopsis no disponible.'}</p>

          <dl className="creditos">
            <div>
              <dt>Dirección</dt>
              <dd className={direccion ? '' : 'sin-dato'}>{direccion || 'No disponible'}</dd>
            </div>
            <div>
              <dt>Guion y autores</dt>
              <dd className={guion ? '' : 'sin-dato'}>{guion || 'No disponible'}</dd>
            </div>
            <div>
              <dt>Producción</dt>
              <dd className={produccion ? '' : 'sin-dato'}>{produccion || 'No disponible'}</dd>
            </div>
          </dl>
        </div>
      </section>

      {!ficha && (
        <p className="aviso">
          No se pudo obtener una ficha externa inequívoca. Revisa la conexión o el token; las reseñas locales siguen disponibles.
        </p>
      )}

      <div className="regla">Valoraciones</div>
      <section className="valoraciones">
        <Valoracion
          titulo="Valoración local"
          clase="local"
          nota={historial.promedio}
          pie={`${historial.resenas.length} ${historial.resenas.length === 1 ? 'reseña' : 'reseñas'}`}
        />
        <Valoracion
          titulo="Valoración TMDB"
          clase="externa"
          nota={notaTmdb}
          pie={ficha ? `${formatoVotos.format(ficha.vote_count)} votos` : 'No disponible'}
        />
      </section>

      <section className="seccion">
        <div className="seccion-cabeza">
          <h2>Reparto</h2>
        </div>
        {reparto.length ? (
          <div className="reparto">
            {reparto.map((a, i) => (
              <article className="actor" key={a.credit_id || a.id}>
                <div className="actor-foto">
                  {a.profile_path && <img src={imagen(a.profile_path, 'w185')} alt={a.name} loading="lazy" />}
                  <span className="actor-numero">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{a.name}</h3>
                <span>{a.character}</span>
              </article>
            ))}
          </div>
        ) : (
          <p className="vacio">Reparto no disponible.</p>
        )}
      </section>

      <section className="seccion">
        <PestanasResenas
          inicial={tab === 'tmdb' ? 'tmdb' : 'locales'}
          cantidadLocales={historial.resenas.length}
          locales={locales}
          externas={externas}
        />
      </section>

      {(local || ficha) && (
        <section className="seccion formulario-resena" id="escribir-resena">
          <h2>Escribir reseña</h2>
          <form action={guardarResena.bind(null, origen, id)}>
            <div className="campo">
              <label htmlFor="usuario">Tu nombre</label>
              <input id="usuario" name="usuario" required maxLength={100} placeholder="Ej. Carmen Ortiz" />
            </div>
            <SelectorEstrellas />
            <div className="campo">
              <label htmlFor="comentario">Comentario</label>
              <textarea id="comentario" name="comentario" maxLength={5000} placeholder="Cuéntanos qué te pareció la película" />
            </div>
            <div className="envio">
              <button className="boton-guardar">Guardar reseña</button>
              {estado === 'ok' && (
                <p className="mensaje ok" role="status">
                  Reseña registrada.
                </p>
              )}
              {estado === 'error' && (
                <p className="mensaje error" role="alert">
                  No se pudo registrar la reseña.
                </p>
              )}
            </div>
          </form>
        </section>
      )}

      <AtribucionTMDB />
    </main>
  );
}
