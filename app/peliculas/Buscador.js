"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { IconoBusqueda } from "../componentes/Icono.js";

function resaltar(titulo, texto) {
  const q = texto.trim();
  const i = titulo.toLowerCase().indexOf(q.toLowerCase());
  if (!q || i < 0) return titulo;
  return (
    <>
      {titulo.slice(0, i)}
      <mark>{titulo.slice(i, i + q.length)}</mark>
      {titulo.slice(i + q.length)}
    </>
  );
}

export default function Buscador({ qInicial = "", orden }) {
  const router = useRouter();
  const [texto, setTexto] = useState(qInicial);
  const [sugerencias, setSugerencias] = useState([]);
  const [abierto, setAbierto] = useState(false);
  const [indice, setIndice] = useState(-1);
  const caja = useRef(null);
  const saltar = useRef(false);

  // Pide sugerencias 250 ms después de la última tecla
  useEffect(() => {
    if (saltar.current) {
      saltar.current = false;
      return;
    }
    const q = texto.trim();
    if (q.length < 2) {
      setSugerencias([]);
      return;
    }
    const controlador = new AbortController();
    const espera = setTimeout(async () => {
      try {
        const res = await fetch(`/api/buscar?q=${encodeURIComponent(q)}`, {
          signal: controlador.signal,
        });
        if (res.ok) {
          setSugerencias(await res.json());
          setIndice(-1);
          setAbierto(true);
        }
      } catch {
        // petición cancelada: se ignora
      }
    }, 250);
    return () => {
      clearTimeout(espera);
      controlador.abort();
    };
  }, [texto]);

  // Cierra la lista al hacer clic fuera
  useEffect(() => {
    function fuera(e) {
      if (caja.current && !caja.current.contains(e.target)) setAbierto(false);
    }
    document.addEventListener("mousedown", fuera);
    return () => document.removeEventListener("mousedown", fuera);
  }, []);

  function ir(q) {
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (orden) params.set("orden", orden);
    const cadena = params.toString();
    router.push(cadena ? `/peliculas?${cadena}` : "/peliculas");
  }

  function elegir(s) {
    saltar.current = true;
    setTexto(s.titulo);
    setAbierto(false);
    setIndice(-1);
    ir(s.titulo);
  }

  function enviar(e) {
    e.preventDefault();
    if (indice >= 0 && sugerencias[indice]) return elegir(sugerencias[indice]);
    setAbierto(false);
    ir(texto);
  }

  function limpiar() {
    saltar.current = true;
    setTexto("");
    setSugerencias([]);
    setAbierto(false);
    ir("");
  }

  function teclas(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setAbierto(true);
      setIndice((i) => Math.min(i + 1, sugerencias.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndice((i) => Math.max(i - 1, -1));
    } else if (e.key === "Escape") {
      setAbierto(false);
    }
  }

  return (
    <form className="buscador" onSubmit={enviar} ref={caja} role="search">
      <div className="buscador-campo">
        <IconoBusqueda />
        <input
          type="search"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onFocus={() => sugerencias.length > 0 && setAbierto(true)}
          onKeyDown={teclas}
          placeholder="Buscar película por título"
          aria-label="Buscar película por título"
          autoComplete="off"
        />
        {texto && (
          <button type="button" className="buscador-boton" onClick={limpiar}>
            Borrar
          </button>
        )}
      </div>

      {abierto && sugerencias.length > 0 && (
        <ul className="sugerencias">
          <li className="sugerencias-titulo">Coincidencias ({sugerencias.length})</li>
          {sugerencias.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                className={i === indice ? "resaltada" : ""}
                onClick={() => elegir(s)}
              >
                <span className="sugerencia-miniatura">
                  {s.poster && (
                    <img src={`https://image.tmdb.org/t/p/w92${s.poster}`} alt="" />
                  )}
                </span>
                <span className="sugerencia-texto">
                  <strong>{resaltar(s.titulo, texto)}</strong>
                  {s.anio && <small>{s.anio}</small>}
                </span>
              </button>
            </li>
          ))}
          <li>
            <button type="submit" className="sugerencias-pie">
              Ver todos los resultados
            </button>
          </li>
        </ul>
      )}
    </form>
  );
}
