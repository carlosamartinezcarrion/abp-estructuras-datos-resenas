import { redirect } from "next/navigation";

// Redirige la página principal al catálogo de películas.
export default function Home() {
    redirect("/peliculas");
}