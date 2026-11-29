import "./globals.css";
import Navegacion from "./componentes/Navegacion.js";
import BotonTema from "./componentes/BotonTema.js";

export const metadata = {
  title: "Reseñas de películas",
  description: "Plataforma de reseñas con estructuras de datos",
};

const SCRIPT_TEMA = `(function(){try{var t=localStorage.getItem("tema");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=IBM+Plex+Mono:wght@400;500;600;700&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&display=swap"
        />
      </head>
      <body suppressHydrationWarning>
        <header className="cabecera">
          <div className="cabecera-interior">
            <div className="cabecera-izq">
              <a href="/peliculas" className="marca">
                <b>Reseñas</b>
                <span>de películas</span>
              </a>
              <Navegacion />
            </div>
            <BotonTema />
          </div>
        </header>
        {children}
        <footer className="pie">
          <div className="pie-interior">Reseñas de películas</div>
        </footer>
      </body>
    </html>
  );
}
