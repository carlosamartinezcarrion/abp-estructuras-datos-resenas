"use client";

import { useState } from "react";

function etiqueta(valor) {
  if (valor >= 4.8) return "Obra maestra";
  if (valor >= 4) return "Excelente";
  if (valor >= 3) return "Notable";
  if (valor >= 2) return "Regular";
  return "Discreta";
}

// Cada estrella tiene dos zonas: la izquierda vale media estrella menos.
export default function SelectorEstrellas({ nombre = "calificacion", inicial = 4.5 }) {
  const [valor, setValor] = useState(inicial);
  const mitades = Array.from({ length: 10 }, (_, i) => (i + 1) / 2);

  return (
    <div className="campo">
      <div className="selector-estrellas-cabeza">
        <span className="campo-etiqueta" id="etiqueta-calificacion">
          Calificación
        </span>
        <span className="selector-valor" aria-live="polite">
          {valor.toFixed(1)} / 5.0 ({etiqueta(valor)})
        </span>
      </div>
      <input type="hidden" name={nombre} value={valor} />
      <div className="selector-estrellas" role="group" aria-labelledby="etiqueta-calificacion">
        <span className="estrellas" style={{ "--valor": valor }} aria-hidden="true" />
        <div className="selector-mitades">
          {mitades.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setValor(m)}
              aria-label={`${m} ${m === 1 ? "estrella" : "estrellas"}`}
              aria-pressed={m === valor}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
