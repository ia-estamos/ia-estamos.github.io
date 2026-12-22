# ¡IA Estamos! — sitio web

Sitio estático (sin servidor) de los Seminarios de Investigación en IA Beauchefinos.

```
index.html     la página (diseño y lógica; normalmente no se toca)
charlas.js     ← los datos: charlas, temas y enlaces. ES EL ÚNICO ARCHIVO A EDITAR.
logos/         logos de la Universidad y de las unidades organizadoras
.nojekyll      archivo vacío que le indica a GitHub Pages publicar tal cual
```

Para verlo en su computador, basta con abrir `index.html` en el navegador.

---

## 1. Publicarlo en GitHub Pages (una sola vez, ~10 minutos)

1. **Crear la organización.** Con su cuenta de GitHub, haga clic en el **+** (arriba a la derecha) → **New organization** → plan **Free**. Nombre sugerido: `ia-estamos`. Si el nombre está tomado, elija otro; la dirección del sitio cambia en consecuencia.
2. **Crear el repositorio.** Dentro de la organización: **Repositories → New repository**.
   - Nombre: exactamente `ia-estamos.github.io` (el nombre de la organización + `.github.io`).
   - Visibilidad: **Public**.
   - No agregue README ni licencia. **Create repository**.
3. **Subir los archivos.** En el repositorio vacío, haga clic en **uploading an existing file**. Arrastre **el contenido** de esta carpeta (`index.html`, `charlas.js`, `.nojekyll`, `LEEME.md` y la carpeta `logos`), no la carpeta contenedora. Luego **Commit changes**.
   - Si su explorador oculta `.nojekyll` (archivo que empieza con punto), puede crearlo desde GitHub: **Add file → Create new file**, nombre `.nojekyll`, contenido vacío, **Commit**.
4. **Activar Pages.** **Settings → Pages** → en *Build and deployment*, Source: **Deploy from a branch**, Branch: **main**, carpeta **/ (root)** → **Save**.
5. Espere uno o dos minutos y abra **https://ia-estamos.github.io**.
6. **Invitar a los colegas.** En la organización: **People → Invite member**. Con el rol *Member* y permiso de escritura sobre el repositorio pueden editar charlas; deje al menos a dos personas como *Owner*.

## 2. Agregar o modificar una charla

1. En GitHub, abra `charlas.js` y haga clic en el lápiz (**Edit this file**).
2. Copie un bloque completo `{ ... },` y péguelo al final de la lista, antes de `];`.
3. Cambie los datos (fecha `AAAA-MM-DD`, hora, sala, nombre, afiliación, título, resumen, temas y enlaces).
4. **Commit changes**. El sitio se actualiza en uno o dos minutos.

La página decide sola: las charlas con fecha futura aparecen en *Próxima* y *Próximas charlas*; las pasadas se mueven al archivo. No hay que borrar nada.

Errores típicos que dejan la página en blanco: una coma faltante entre bloques, o comillas sin cerrar. Si ocurre, revise el último cambio (pestaña **History** del archivo) o deshágalo.

Los temas deben escribirse exactamente como en la lista `TAGS`. Para agregar un tema nuevo, agréguelo a `TAGS`.

## 3. Dirección institucional (opcional, más adelante)

1. Pida a soporte TI del DCC o de la FCFM un subdominio, por ejemplo `iaestamos.dcc.uchile.cl`, con un registro **CNAME** que apunte a `ia-estamos.github.io`.
2. Cuando esté creado: **Settings → Pages → Custom domain**, escriba el subdominio y **Save**. Luego marque **Enforce HTTPS** (puede tardar un rato en estar disponible).

## 4. Cambiar logos o textos

- Logos: reemplace el archivo en `logos/` manteniendo el mismo nombre.
- El texto "Temporada 2027 — fecha de inicio por confirmar" se cambia en `charlas.js` (`sinProxima`).
- Los enlaces de Google Calendar y Google Group están en `charlas.js` (`calendario`, `grupo`).
