"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Publicacion } from "@/lib/contenido";
import { Corazon, Instagram, Play } from "./Iconos";

export default function Galeria({
  items,
  variante = "reel",
}: {
  items: Publicacion[];
  variante?: "reel" | "publicidad";
}) {
  const [activo, setActivo] = useState<Publicacion | null>(null);

  useEffect(() => {
    if (!activo) return;
    const cerrar = (e: KeyboardEvent) => e.key === "Escape" && setActivo(null);
    document.addEventListener("keydown", cerrar);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", cerrar);
      document.body.style.overflow = "";
    };
  }, [activo]);

  return (
    <>
      <div
        className={
          variante === "publicidad"
            ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            : "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4"
        }
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActivo(item)}
            className="group relative overflow-hidden rounded-2xl bg-noche text-left ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-rojo/60 focus-visible:outline-2 focus-visible:outline-rojo"
            aria-label={`Ver ${item.titulo}`}
          >
            <div className={`relative overflow-hidden ${variante === "publicidad" ? "aspect-[4/5]" : "aspect-[9/16]"}`}>
              <Image
                src={item.imagen}
                alt={item.titulo}
                fill
                sizes={variante === "publicidad" ? "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"}
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-rojo/90 opacity-0 shadow-lg shadow-rojo/40 transition group-hover:opacity-100">
                <Play className="ml-0.5 size-6" />
              </span>
              {item.etiqueta && (
                <span className="absolute top-3 left-3 rounded-full bg-oro px-3 py-1 text-[11px] font-bold tracking-wider text-tinta uppercase">
                  {item.etiqueta}
                </span>
              )}
              {item.likes && (
                <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold backdrop-blur">
                  <Corazon className="size-3.5 text-rojo" /> {item.likes}
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-4">
                {item.marca && (
                  <p className="text-xs font-semibold tracking-widest text-oro uppercase">{item.marca}</p>
                )}
                <h3 className="font-display text-lg leading-tight tracking-wide uppercase sm:text-xl">
                  {item.titulo}
                </h3>
                {variante === "publicidad" && (
                  <p className="mt-1 text-sm text-crema/75">{item.descripcion}</p>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      {activo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activo.titulo}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setActivo(null)}
        >
          <div
            className="relative flex max-h-full w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.instagram.com/p/${activo.id}/embed/`}
              title={activo.titulo}
              className="h-[75vh] w-full"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
            <div className="flex items-center justify-between gap-3 bg-tinta px-4 py-3">
              <a
                href={activo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-oro hover:underline"
              >
                <Instagram className="size-4" /> Abrir en Instagram
              </a>
              <button
                type="button"
                onClick={() => setActivo(null)}
                className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold hover:bg-white/20"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
