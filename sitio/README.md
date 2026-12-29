# Sitio macte.cl y firma de correo

- `publico/`: primera versión publicada en https://macte.cl (29-12-2026). Después se publicó un SEO nuevo que no está aquí: antes de volver a publicar, compara con el sitio en vivo.
- `preparar.mjs`: arma `publico/` desde la landing elegida, `node sitio/preparar.mjs <trazo-bermellon.html> https://macte.cl`.
- `seo.mjs`: vista previa, iconos en fondo blanco, título, descripción y mapa del sitio. Lo ejecuta `preparar.mjs`.
- `firma/firma.mjs`: genera la firma de correo, `node sitio/firma/firma.mjs "Nombre Apellido" "Cargo"`. Para usarla, abrir `firma/firma.html`, copiar todo y pegar en Gmail.

El sitio está en Vercel (proyecto `macte`) y no se publica solo al subir cambios a GitHub.
