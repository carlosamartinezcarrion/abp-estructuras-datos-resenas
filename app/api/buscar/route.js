import { NextResponse } from "next/server";
import { buscarPeliculas } from "../../../services/buscarPeliculas.js";

export async function GET(request) {
  const q = request.nextUrl.searchParams.get("q") ?? "";

  const sugerencias =
    q.trim().length < 2
      ? []
      : buscarPeliculas(q, 6)
          .slice(0, 6)
          .map((p) => ({
            id: p.id,
            titulo: p.titulo,
            anio: p.anio,
            poster: p.poster ?? null,
          }));

  return NextResponse.json(sugerencias);
}