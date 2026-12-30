# DividendoSeguro

Web estática (Astro) de dividendoseguro.com. Se publica sola en GitHub Pages con cada cambio en `main`.

## Datos
Los datos de `src/data/*.json` y `public/notas.csv` los genera y sube automáticamente un repositorio **privado**
(metodología, cálculo y acceso a la hoja de datos). Este repositorio público solo contiene la web y los datos que se muestran en ella.

Antes de subir datos nuevos, ejecuta `python3 scripts/limpiar_datos.py`: quita los comentarios internos que la web no muestra.

## Añadir novedades o editar descripciones
- Editor visual: https://app.pagescms.org → entra con GitHub → repositorio `Dividendoseguro`.
- O a mano: un archivo Markdown en `src/content/entradas/` (novedades) o `src/content/empresas/<id>.md` (descripciones).

## Precios en vivo
`src/lib/precios.ts` lee la pestaña PRECIOS de Google Sheets publicada como CSV (TIKR, PRECIO, DIVISA).
Si falla, se muestra el precio de la última exportación.

## Desarrollo
```
npm install
npm run dev
```
