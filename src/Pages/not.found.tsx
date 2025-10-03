// src/Pages/not.found.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import cat404 from "../assets/notfound-cat.jpg";

export default function NotFound() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // window.gtag?.('event', '404', { path: pathname });
  }, [pathname]);

  return (
    <main className="w-full">
      <div className="mx-auto max-w-7xl px-6">
        {/* Wrapper que CENTRA verticalmente el contenido */}
        {/* Ajusta 120px si tu navbar+padding ocupa más/menos altura */}
        <div className="flex min-h-[calc(100vh-120px)] items-center">
          {/* Grilla de 2 columnas tipo Amazon */}
          <div className="grid w-full grid-cols-1 md:grid-cols-2 items-center gap-10">
            {/* Texto (izquierda) */}
            <section className="order-2 md:order-1">
              <p className="text-emerald-600 font-semibold tracking-wide">404</p>

              <h1 className="text-[40px] sm:text-[56px] md:text-[72px] leading-[0.95] font-extrabold tracking-tight text-zinc-900">
                LO SENTIMOS
              </h1>

              <p className="mt-4 text-2xl text-zinc-700">
                no pudimos encontrar <br className="hidden sm:block" />
                la página que buscabas
              </p>

              <p className="mt-4 text-zinc-600">
                Trata de usar la barra de búsqueda o visita{" "}
                <Link
                  to="/"
                  className="text-emerald-600 hover:text-emerald-700 underline underline-offset-2"
                >
                  la página principal
                </Link>
                .
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                Ruta solicitada:{" "}
                <span className="font-mono bg-zinc-100 px-2 py-0.5 rounded">
                  {pathname}
                </span>
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate(-1)}
                  className="rounded-xl px-4 py-2 border border-zinc-300 hover:bg-zinc-50"
                >
                  Volver
                </button>
                <Link
                  to="/"
                  className="rounded-xl px-4 py-2 bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  Ir al inicio
                </Link>
              </div>
            </section>

            {/* Imagen (derecha) */}
            <section className="order-1 md:order-2 flex md:justify-end justify-center">
              <figure className="w-full max-w-lg">
                <img
                  src={cat404}
                  alt="Gato mirando la cámara en una calle nocturna"
                  className="w-full h-auto rounded-2xl object-cover shadow-sm ring-1 ring-black/5"
                />
              </figure>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
