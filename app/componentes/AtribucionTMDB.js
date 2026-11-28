import fs from "node:fs";
import path from "node:path";

export default function AtribucionTMDB() {
  const hayLogo = fs.existsSync(path.join(process.cwd(), "public", "tmdb-logo.svg"));

  return (
    <section className="atribucion" aria-label="Atribución de TMDB">
      <a href="https://www.themoviedb.org/" className="atribucion-logo" target="_blank" rel="noreferrer">
        {hayLogo ? <img src="/tmdb-logo.svg" alt="TMDB" /> : "TMDB"}
      </a>
      <p>
        This application uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.
      </p>
    </section>
  );
}
