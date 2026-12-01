"use client";

import { useEffect, useState } from "react";
import { perfil } from "@/lib/contenido";
import { Instagram } from "./Iconos";

const enlaces = [
  ["#sobre-mi", "Sobre mí"],
  ["#publicidades", "Publicidades"],
  ["#destacados", "Destacados"],
  ["#series", "Series"],
  ["#shows", "Shows"],
] as const;

export default function Navegacion() {
  const [abierto, setAbierto] = useState(false);
  const [solido, setSolido] = useState(false);

  useEffect(() => {
    const alScroll = () => setSolido(window.scrollY > 40);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition ${
        solido || abierto ? "bg-tinta/90 shadow-lg shadow-black/40 backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#inicio" className="font-script text-3xl leading-none text-crema">
          Anaís Urbano
        </a>
        <ul className="hidden items-center gap-7 text-sm font-semibold tracking-wide uppercase lg:flex">
          {enlaces.map(([href, texto]) => (
            <li key={href}>
              <a href={href} className="text-crema/80 transition hover:text-oro">
                {texto}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-4 lg:flex">
          <a href={perfil.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-oro">
            <Instagram />
          </a>
          <a href="#contacto" className="rounded-full bg-rojo px-5 py-2.5 text-sm font-bold tracking-wide uppercase transition hover:bg-rojo-oscuro">
            Contrátame
          </a>
        </div>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-full bg-white/10 lg:hidden"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          onClick={() => setAbierto((v) => !v)}
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-crema transition ${abierto ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-crema transition ${abierto ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>
      {abierto && (
        <ul className="flex flex-col gap-1 px-5 pb-6 lg:hidden">
          {[...enlaces, ["#contacto", "Contacto"] as const].map(([href, texto]) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setAbierto(false)}
                className="block rounded-xl px-3 py-3 font-display text-2xl tracking-wide uppercase hover:bg-white/5"
              >
                {texto}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
