"use client";

import { useState } from "react";

export default function PestanasResenas({ inicial = "locales", cantidadLocales, locales, externas }) {
  const [activa, setActiva] = useState(inicial);

  return (
    <>
      <div className="seccion-cabeza">
        <h2>Reseñas</h2>
        <div className="pestanas" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activa === "locales"}
            onClick={() => setActiva("locales")}
          >
            Locales ({cantidadLocales})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activa === "tmdb"}
            onClick={() => setActiva("tmdb")}
          >
            TMDB
          </button>
        </div>
      </div>
      <div role="tabpanel" hidden={activa !== "locales"}>
        {locales}
      </div>
      <div role="tabpanel" hidden={activa !== "tmdb"}>
        {externas}
      </div>
    </>
  );
}
