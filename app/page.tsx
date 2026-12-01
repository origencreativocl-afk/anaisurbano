import Image from "next/image";
import FormularioContacto from "@/components/FormularioContacto";
import Galeria from "@/components/Galeria";
import { Correo, Instagram, WhatsApp } from "@/components/Iconos";
import Navegacion from "@/components/Navegacion";
import { cifras, destacados, perfil, publicidades, series, servicios, shows } from "@/lib/contenido";

function Titulo({ antes, titulo, id }: { antes: string; titulo: string; id?: string }) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="font-script text-3xl text-oro sm:text-4xl">{antes}</p>
      <h2 id={id} className="font-display text-5xl leading-none tracking-wide uppercase sm:text-7xl">
        {titulo}
      </h2>
    </div>
  );
}

const formatoFecha = new Intl.DateTimeFormat("es-VE", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

export default function Inicio() {
  const whatsapp = perfil.whatsapp ? `https://wa.me/${perfil.whatsapp}` : null;

  return (
    <>
      <Navegacion />
      <main id="inicio">
        {/* Portada */}
        <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 lg:min-h-svh lg:pb-24">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_20%,rgba(225,29,63,0.35),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(232,194,122,0.15),transparent_50%)]" />
          <p
            aria-hidden
            className="texto-contorno pointer-events-none absolute -bottom-6 left-1/2 -z-10 -translate-x-1/2 font-display text-[22vw] leading-none whitespace-nowrap uppercase"
          >
            Punta y Tacón
          </p>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-oro/40 bg-oro/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-oro uppercase">
                Creadora de contenido · Venezuela
              </p>
              <h1>
                <span className="block font-script text-6xl text-crema sm:text-8xl">Anaís Urbano</span>
                <span className="mt-2 block font-display text-6xl leading-[0.9] tracking-wide uppercase sm:text-8xl lg:text-9xl">
                  Punta <span className="text-rojo">y</span> Tacón <span aria-hidden>👠</span>
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-crema/80">
                Humor, baile, actuación y la vida real del barrio. Una comunidad gigante que cree en ella y una
                sola frase que lo resume todo: <em className="brillo font-semibold not-italic">{perfil.lema.toLowerCase()}</em>.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contacto" className="rounded-full bg-rojo px-7 py-3.5 font-bold tracking-wider uppercase shadow-lg shadow-rojo/30 transition hover:bg-rojo-oscuro">
                  Contrátame para tu marca
                </a>
                <a href="#publicidades" className="rounded-full border border-white/25 px-7 py-3.5 font-bold tracking-wider uppercase transition hover:border-oro hover:text-oro">
                  Ver portafolio
                </a>
              </div>
              <dl className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {cifras.map((c) => (
                  <div key={c.etiqueta}>
                    <dt className="sr-only">{c.etiqueta}</dt>
                    <dd className="font-display text-4xl tracking-wide text-oro">{c.valor}</dd>
                    <dd className="text-xs tracking-wide text-crema/60 uppercase">{c.etiqueta}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2rem] bg-gradient-to-br from-rojo to-oro opacity-70 blur-sm" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] ring-1 ring-white/20">
                <Image
                  src="/fotos/entrevista-anna-vaccarella.jpg"
                  alt="Anaís Urbano con su característico top rojo"
                  fill
                  priority
                  sizes="(min-width:1024px) 45vw, 90vw"
                  className="object-cover object-[60%_30%]"
                />
              </div>
              <a
                href={perfil.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl bg-crema px-4 py-3 text-tinta shadow-2xl sm:-left-8"
              >
                <Image src="/fotos/perfil.jpg" alt="" width={44} height={44} className="rounded-full ring-2 ring-rojo" />
                <span>
                  <span className="block text-sm font-bold">{perfil.usuarioInstagram}</span>
                  <span className="block text-xs text-tinta/60">300K seguidores en Instagram</span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Sobre mí */}
        <section id="sobre-mi" className="scroll-mt-20 border-y border-white/10 bg-noche py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:gap-20">
            <div>
              <Titulo antes="Mi historia" titulo="Sobre mí" />
              <div className="space-y-5 text-lg leading-relaxed text-crema/80">
                <p>
                  Soy Anaís, una creadora de contenido variado y multifacético nacida en las{" "}
                  <strong className="text-crema">Lomas de Carapita, Caracas</strong>. Madre, soñadora y artista desde
                  niña: el baile, la actuación y los tacones siempre fueron mi lugar.
                </p>
                <p>
                  En redes comparto humor, sketches, series y la vida real del barrio, sin filtros. Tal vez no me
                  defina un número, pero tengo una comunidad gigante, real y con un corazón enorme.
                </p>
                <p>
                  Por más dura que sea la vida, salgo dando <span className="font-semibold text-rojo">punta y tacón</span>.
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {servicios.map((s, i) => (
                <article
                  key={s.titulo}
                  className="rounded-2xl border border-white/10 bg-tinta p-6 transition hover:border-rojo/50"
                >
                  <span className="font-display text-4xl text-rojo">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-2xl tracking-wide uppercase">{s.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-crema/70">{s.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Publicidades */}
        <section id="publicidades" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Titulo antes="Marcas que confían" titulo="Portafolio de publicidades" />
              <a href="#contacto" className="mb-10 rounded-full border border-oro/50 px-6 py-3 text-sm font-bold tracking-wider text-oro uppercase hover:bg-oro hover:text-tinta sm:mb-14">
                Quiero mi campaña
              </a>
            </div>
            <Galeria items={publicidades} variante="publicidad" />
          </div>
        </section>

        {/* Destacados */}
        <section id="destacados" className="scroll-mt-20 bg-gradient-to-b from-noche to-tinta py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5">
            <Titulo antes="Lo más visto" titulo="Fotos y videos destacados" />
            <Galeria items={destacados} />
            <div className="mt-10 text-center">
              <a
                href={perfil.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rojo via-rojo-oscuro to-oro px-7 py-3.5 font-bold tracking-wider uppercase"
              >
                <Instagram /> Sígueme en Instagram
              </a>
            </div>
          </div>
        </section>

        {/* Series */}
        <section id="series" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5">
            <Titulo antes="Ya disponibles" titulo="Series" />
            <div className="grid gap-6 lg:grid-cols-3">
              {series.map((s) => (
                <a
                  key={s.titulo}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl ring-1 ring-white/10"
                >
                  <Image src={s.imagen} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="-z-10 object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  <div className="p-7">
                    <span className="rounded-full bg-rojo px-3 py-1 text-[11px] font-bold tracking-wider uppercase">{s.estado}</span>
                    <h3 className="mt-4 font-display text-4xl leading-none tracking-wide uppercase">{s.titulo}</h3>
                    <p className="mt-3 text-sm text-crema/80">{s.descripcion}</p>
                    <span className="mt-5 inline-block text-sm font-bold tracking-wider text-oro uppercase group-hover:underline">
                      Ver ahora →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Shows */}
        <section id="shows" className="scroll-mt-20 border-y border-white/10 bg-noche py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Titulo antes="En vivo" titulo={shows.nombre} />
              <p className="text-lg leading-relaxed text-crema/80">{shows.descripcion}</p>
              <a href="#contacto" className="mt-8 inline-block rounded-full bg-rojo px-7 py-3.5 font-bold tracking-wider uppercase hover:bg-rojo-oscuro">
                Lleva el show a tu evento
              </a>
            </div>
            <div>
              <h3 className="mb-5 font-display text-3xl tracking-wide uppercase">Próximas fechas</h3>
              {shows.fechas.length > 0 ? (
                <ul className="divide-y divide-white/10 rounded-2xl border border-white/10">
                  {shows.fechas.map((f) => (
                    <li key={f.fecha + f.lugar} className="flex flex-wrap items-center justify-between gap-4 p-5">
                      <div className="flex items-center gap-5">
                        <span className="font-display text-2xl text-oro uppercase">{formatoFecha.format(new Date(f.fecha))}</span>
                        <span>
                          <span className="block font-semibold">{f.ciudad}</span>
                          <span className="block text-sm text-crema/60">{f.lugar}</span>
                        </span>
                      </div>
                      {f.entradas && (
                        <a href={f.entradas} target="_blank" rel="noopener noreferrer" className="rounded-full border border-oro px-5 py-2 text-sm font-bold text-oro uppercase hover:bg-oro hover:text-tinta">
                          Entradas
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex items-center gap-5 rounded-2xl border border-dashed border-oro/40 p-6">
                  <Image src={shows.imagen} alt="" width={80} height={80} className="rounded-full ring-2 ring-rojo" />
                  <p className="text-crema/80">
                    Nuevas fechas por anunciar. ¿Quieres el show en tu ciudad, fiesta o evento?{" "}
                    <a href="#contacto" className="font-semibold text-oro underline">Escríbeme</a>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <Titulo antes="Trabajemos juntos" titulo="Contacto" />
              <p className="text-lg text-crema/80">
                Publicidad, colaboraciones, shows, series o entrevistas. Cuéntame tu idea y te respondo con una propuesta.
              </p>
              <ul className="mt-8 space-y-4">
                <li>
                  <a href={`mailto:${perfil.correo}`} className="flex items-center gap-3 text-lg hover:text-oro">
                    <span className="grid size-11 place-items-center rounded-full bg-rojo"><Correo /></span>
                    {perfil.correo}
                  </a>
                </li>
                <li>
                  <a href={perfil.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg hover:text-oro">
                    <span className="grid size-11 place-items-center rounded-full bg-rojo"><Instagram /></span>
                    {perfil.usuarioInstagram}
                  </a>
                </li>
                {whatsapp && (
                  <li>
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg hover:text-oro">
                      <span className="grid size-11 place-items-center rounded-full bg-rojo"><WhatsApp /></span>
                      WhatsApp
                    </a>
                  </li>
                )}
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 bg-noche p-6 sm:p-10">
              <FormularioContacto />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-noche">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-10 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-script text-3xl">Anaís Urbano</p>
            <p className="text-sm text-crema/60">{perfil.alias} 👠 · {perfil.lema}</p>
          </div>
          <div className="flex items-center gap-3">
            <a href={perfil.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-rojo"><Instagram /></a>
            <a href={`mailto:${perfil.correo}`} aria-label="Correo" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-rojo"><Correo /></a>
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-rojo"><WhatsApp /></a>
            )}
          </div>
          <p className="text-xs text-crema/40">© Anaís Urbano. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  );
}
