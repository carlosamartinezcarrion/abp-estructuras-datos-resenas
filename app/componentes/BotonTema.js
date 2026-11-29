"use client";

export default function BotonTema() {
  function alternar() {
    const raiz = document.documentElement;
    const oscuro = raiz.dataset.theme === "dark";
    const nuevo = oscuro ? "light" : "dark";
    raiz.dataset.theme = nuevo;
    try {
      localStorage.setItem("tema", nuevo);
    } catch {
      // sin almacenamiento disponible: el tema solo dura esta visita
    }
  }

  return (
    <button type="button" className="boton-tema" onClick={alternar} aria-label="Cambiar entre tema claro y oscuro">
      <svg className="icono-sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="icono-luna" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      <span>Modo</span>
    </button>
  );
}
