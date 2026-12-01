# Anaís Urbano · Punta y Tacón 👠

Sitio web oficial de Anaís Urbano: portafolio de publicidades, fotos y videos destacados, series, shows y contacto para marcas.

## Editar el contenido

Todo el texto, las cifras, las publicidades, las series y las fechas de shows están en `lib/contenido.ts`.
Las fotos van en `public/fotos/`.

- **Nueva publicidad o video destacado:** agrega un objeto a `publicidades` o `destacados` con el ID del post de Instagram (la parte después de `/p/` o `/reel/`).
- **Fechas de shows:** agrega elementos a `shows.fechas` (`{ fecha: "2027-01-20", ciudad: "Caracas", lugar: "...", entradas: "https://..." }`).
- **WhatsApp / otras redes:** completa `perfil.whatsapp` (solo dígitos con código de país) y aparecerá el botón automáticamente.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

El formulario de contacto abre el correo del visitante con el mensaje listo para `urbanoanais2@gmail.com` (no necesita servidor ni claves).
Se puede publicar gratis en Vercel importando el repositorio.
