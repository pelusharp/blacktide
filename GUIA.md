# Guía de edición rápida de Blacktide

## Qué es cada cosa

    blacktide-web/
    ├── index.html          La web (no hace falta tocarla)
    ├── admin.html          Tu editor de contenido
    ├── GUIA.md             Esta guía
    ├── css/styles.css      Colores, fuentes y tamaños
    ├── js/app.js           Funcionamiento (no tocar)
    ├── content/
    │   ├── config.json     Nombre, portada, enlaces, redes, aviso legal
    │   ├── noticias.json   Parches y anuncios
    │   ├── wiki.json       Armas, ítems, criaturas, mapas, códigos…
    │   └── faq.json        Preguntas frecuentes
    └── img/                Logo, icono y banner

## Lo primero que debes cambiar
1. El enlace de Roblox (`0000000000` es inventado).
2. Los enlaces de Discord, YouTube y X. Para quitar una red, bórrala.
3. Las noticias, la wiki y las preguntas: son **ejemplos inventados**.

## Editar textos, noticias y wiki
1. Descomprime el ZIP y abre `admin.html` con doble clic.
2. Pulsa **Abrir archivo .json** y selecciona los archivos de `content/` (puedes elegir los cuatro).
3. Elige la pestaña: Noticias, Wiki, FAQ o Textos y enlaces.
4. Pulsa **+ Añadir** o abre un elemento para editarlo. `*` significa obligatorio.
5. Pulsa **Descargar JSON actualizado** (se descarga solo la pestaña abierta; un `•` marca las que faltan).
6. Mueve el archivo descargado a `content/` y sustituye el antiguo. El nombre debe ser exacto: `noticias.json`, no `noticias (1).json`.

Consejo: abre siempre el archivo más reciente (el de tu carpeta o el de GitHub), para no pisar cambios.

Las noticias se ordenan solas por fecha. Se ven las 3 últimas y el resto con un botón.
Para una categoría o rareza nueva: pestaña Wiki, listas del final. Aparecerá en el desplegable al cambiar de pestaña y volver.

## Cambiar imágenes
- Copia la imagen nueva en `img/` (por ejemplo `banner.jpg`).
- En `admin.html` > Textos y enlaces > Imágenes, escribe `img/banner.jpg`.
- En noticias y wiki, escribe la ruta en el campo **Imagen**.
- Nombres sin espacios ni tildes. **Mayúsculas importan**: `Banner.JPG` no es `banner.jpg`.
- Tamaños recomendados: banner 1600×900, logo cuadrado 256×256, resto 800×450. Intenta que pesen menos de 300 KB.
- El icono de la pestaña es `img/favicon.svg`. Si usas un PNG, cambia su línea en `index.html`.

## Cambiar colores y fuentes
Abre `css/styles.css` con el Bloc de notas y edita solo el bloque `:root` del principio. Ejemplo:

    --color-acento: #d6b25e;   /* botones y enlaces en dorado */

No borres los `;`. Los colores de rareza se cambian en la pestaña Wiki. El logo y el banner de ejemplo tienen sus propios colores.

## Ver la web en tu ordenador
Con doble clic en `index.html` **no se carga el contenido**: los navegadores lo impiden. Opciones:
- Con Python instalado, abre una terminal en la carpeta, escribe `python -m http.server` y entra en http://localhost:8000
- Con Visual Studio Code, instala la extensión **Live Server** y pulsa «Go Live».
- O súbela directamente y mírala en internet.

## Subirla gratis

### GitHub Pages
1. Crea una cuenta en github.com y un repositorio **público**, por ejemplo `blacktide`.
2. **Add file > Upload files** y arrastra el **contenido** de `blacktide-web` (`index.html` debe quedar arriba del todo, no dentro de otra carpeta). Pulsa **Commit changes**.
3. **Settings > Pages > Deploy from a branch**, rama `main`, carpeta `/ (root)`, **Save**.
4. En unos minutos tendrás `https://TU-USUARIO.github.io/blacktide/`.

**Para actualizar:** entra en la carpeta `content` del repositorio, **Add file > Upload files**, sube el JSON nuevo y **Commit changes**.

### Netlify (alternativa)
En app.netlify.com/drop arrastra la carpeta entera. Para actualizar, vuelve a arrastrarla en **Deploys**.

### Vercel
Conecta tu repositorio de GitHub; no necesita ningún ajuste de compilación. Cada cambio en GitHub se publica solo.

## Si algo falla
- **Aviso «Error en content/…»:** ese archivo está mal escrito o no está. Recupera la versión anterior (en GitHub, «History») y edítalo solo con `admin.html`.
- **No veo los cambios:** espera unos minutos y recarga con Ctrl + F5.
- **Vista previa al compartir el enlace:** esos textos están al principio de `index.html`.

## Reglas de Roblox
- No pongas la dirección de tu web **dentro del juego**: Roblox no permite enlaces externos en las experiencias. Las redes van en la sección de enlaces sociales de la página del juego, solo las que Roblox admite.
- No vendas objetos, moneda ni ventajas fuera de Roblox.
- No uses el logo de Roblox como si fuera tuyo y mantén el aviso legal del pie.
- Revisa las normas actuales de Roblox de vez en cuando, porque cambian.

`admin.html` puede subirse con la web (no puede modificarla), pero si prefieres que nadie lo vea, no lo subas.
