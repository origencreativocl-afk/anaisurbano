"use client";

import { useState } from "react";
import { perfil } from "@/lib/contenido";

const motivos = ["Publicidad", "Colaboración", "Show / evento", "Series / actuación", "Prensa / entrevista", "Otro"];

const campo =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-crema placeholder:text-crema/40 focus:border-oro focus:outline-none";

export default function FormularioContacto() {
  const [motivo, setMotivo] = useState(motivos[0]);
  const [enviado, setEnviado] = useState(false);

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const lineas = [
      `Motivo: ${motivo}`,
      `Nombre: ${d.get("nombre")}`,
      `Marca / empresa: ${d.get("empresa") || "-"}`,
      `Correo: ${d.get("correo")}`,
      `Teléfono / WhatsApp: ${d.get("telefono") || "-"}`,
      `Fecha tentativa: ${d.get("fecha") || "-"}`,
      "",
      String(d.get("mensaje") ?? ""),
    ];
    const asunto = `[${motivo}] ${d.get("empresa") || d.get("nombre")} · Contacto web`;
    window.location.href = `mailto:${perfil.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(lineas.join("\n"))}`;
    setEnviado(true);
  }

  return (
    <form onSubmit={enviar} className="space-y-5" data-testid="formulario-contacto">
      <fieldset>
        <legend className="mb-3 text-sm font-semibold tracking-wider text-crema/70 uppercase">¿Qué necesitas?</legend>
        <div className="flex flex-wrap gap-2">
          {motivos.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMotivo(m)}
              aria-pressed={motivo === m}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                motivo === m ? "border-rojo bg-rojo text-white" : "border-white/20 text-crema/80 hover:border-oro hover:text-oro"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="nombre" required placeholder="Tu nombre *" className={campo} autoComplete="name" />
        <input name="empresa" placeholder="Marca o empresa" className={campo} autoComplete="organization" />
        <input name="correo" type="email" required placeholder="Correo *" className={campo} autoComplete="email" />
        <input name="telefono" type="tel" placeholder="Teléfono / WhatsApp" className={campo} autoComplete="tel" />
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm text-crema/60">Fecha tentativa (opcional)</span>
        <input name="fecha" type="date" className={`${campo} [color-scheme:dark]`} />
      </label>
      <textarea
        name="mensaje"
        required
        rows={5}
        placeholder="Cuéntame sobre tu marca, el proyecto o el evento *"
        className={campo}
      />
      <button
        type="submit"
        className="w-full rounded-full bg-rojo px-8 py-4 font-bold tracking-wider uppercase transition hover:bg-rojo-oscuro sm:w-auto"
      >
        Enviar propuesta
      </button>
      {enviado && (
        <p role="status" className="text-sm text-oro">
          Se abrió tu aplicación de correo con el mensaje listo. Si no se abrió, escribe directamente a{" "}
          <a href={`mailto:${perfil.correo}`} className="underline">
            {perfil.correo}
          </a>
          .
        </p>
      )}
    </form>
  );
}
